import { getPeerList } from "./tracker.js";
import { open } from "./torrent-parser.js";
import { logger } from './logger.js';
import path from "path";

logger.info('Starting BitTorrent client');
const torrent = open(path.join('src', 'data', 'puppy.torrent'));
logger.debug(`Torrent metadata keys: ${Object.keys(torrent).join(', ')}`);

getPeerList(torrent, peers => {
    logger.info(`List of peers (${peers.length})`);
    logger.debug(JSON.stringify(peers, null, 2));
})



