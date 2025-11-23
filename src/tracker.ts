import * as urlLib from 'url';
import dgram from 'dgram';
import crypto from "crypto";
import * as torrentParser from './torrent-parser.js';
import * as util from './util.js'
import { logger } from './logger.js';

const urlParse = urlLib.parse;

interface Peer {
    ip: string;
    port: number;
}

/*
    1. Make connection request
        - Create a socket and pass the tracker url for making an connection request
        - Make connection request with the necessary info 
    2. Announce request
*/
export function getPeerList(torrent: any, callback: (peers: Peer[]) => void) {
    try {
        logger.info('getPeerList called');
        logger.debug(`Torrent announce: ${Buffer.from(torrent.announce).toString('utf8')}`);
        const socket = dgram.createSocket('udp4');
        const url = urlParse(Buffer.from(torrent.announce).toString('utf8'));
        udpSend(socket, buildConnReq(), url);

        socket.on("message", function (response) {
            const type = respType(response);
            logger.debug(`Received tracker response; type=${type}`);
            if (type == "connect") {
                const connResp = parseConnResp(response);
                logger.debug(`Connection response parsed: transactionId=${connResp.transactionId}`);
                // 3. send announce request
                const announceReq = buildAnnounceReq(connResp.connectionId, torrent);
                udpSend(socket, announceReq, url);
            } else if (type == "announce") {
                const announceResp = parseAnnounceResp(response);
                logger.info(`Announce response: ${announceResp.peers.length} peers`);
                callback(announceResp.peers);
            }
        })
    } catch (e) {
        logger.error("error while getting peerlist: ", e);
    }
}

function udpSend(socket: dgram.Socket, message: Buffer, url: any, callback = () => { }) {
    logger.debug(`Sending UDP message to ${url.host}:${url.port} (${message.length} bytes)`);
    socket.send(message, 0, message.length, url.port, url.host, callback);
}


function buildConnReq() {
    /*
    1. Alloc buffer
    2. Add connection id
    3. Add action 
    4. Gen transaction id and add to buffer
    */

    const buf = Buffer.alloc(16);

    buf.writeUint32BE(0x417, 0)
    buf.writeUint32BE(27101980, 4)

    buf.writeUint32BE(0, 8);

    crypto.randomBytes(4).copy(buf, 12);

    return buf;
}
function buildAnnounceReq(connId: Buffer, torrent: any, port = 6881) {
    const buf = Buffer.allocUnsafe(98);

    // connection id
    connId.copy(buf, 0);
    // action
    buf.writeUInt32BE(1, 8);
    // transaction id
    crypto.randomBytes(4).copy(buf, 12);
    // info hash
    torrentParser.infoHash(torrent).copy(buf, 16);
    // peerId
    util.genId().copy(buf, 36);
    // downloaded
    Buffer.alloc(8).copy(buf, 56);
    // left
    torrentParser.size(torrent).copy(buf, 64);
    // uploaded
    Buffer.alloc(8).copy(buf, 72);
    // event
    buf.writeUInt32BE(0, 80);
    // ip address
    buf.writeUInt32BE(0, 80);
    // key
    crypto.randomBytes(4).copy(buf, 88);
    // num want
    buf.writeInt32BE(-1, 92);
    // port
    buf.writeUInt16BE(port, 96);

    return buf;
}

function respType(resp: Buffer) {
    const action = resp.readUInt32BE(0);
    if (action == 0) return "connect";
    if (action == 1) return "announce";
}

function parseConnResp(resp: Buffer) {
    return {
        action: resp.readUInt32BE(0),
        transactionId: resp.readUInt32BE(4),
        connectionId: resp.slice(8)
    }
}

function parseAnnounceResp(resp: Buffer) {
    function group(iterable: Buffer, groupSize: number) {
        let groups = [];
        for (let i = 0; i < iterable.length; i += groupSize) {
            groups.push(iterable.slice(i, i + groupSize));
        }
        return groups;
    }

    return {
        action: resp.readUInt32BE(0),
        transactionId: resp.readUInt32BE(4),
        leechers: resp.readUInt32BE(8),
        seeders: resp.readUInt32BE(12),
        peers: group(resp.slice(20), 6).map(address => {
            return {
                ip: address.slice(0, 4).join('.'),
                port: address.readUInt16BE(4)
            }
        })
    }
}

export default { getPeerList };

