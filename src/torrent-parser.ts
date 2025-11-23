'use strict';

import fs from 'fs';
import bencode from 'bencode';
import crypto from 'crypto';
import { logger } from './logger.js';

export function open(filepath: string) {
  logger.debug(`Opening torrent file: ${filepath}`);
  const data = bencode.decode(fs.readFileSync(filepath));
  logger.info(`Parsed torrent: ${filepath}`);
  return data;
};

export function size(torrent: any) {
  logger.debug('Computing torrent size');
  // compute total size as BigInt
  const size = torrent.info.files ?
    torrent.info.files.reduce((acc: any, file: any) => acc + BigInt(file.length), 0n) :
    BigInt(torrent.info.length);

  const buf = Buffer.alloc(8);
  if (typeof buf.writeBigUInt64BE === 'function') {
    buf.writeBigUInt64BE(size);
    logger.debug(`Torrent size (bytes) written using writeBigUInt64BE: ${size}`);
    return buf;
  }

  // fallback for older Node versions: write bytes manually (big-endian)
  let temp = size;
  for (let i = 7; i >= 0; i--) {
    buf[i] = Number(temp & 0xFFn);
    temp >>= 8n;
  }
  logger.debug(`Torrent size (bytes) written manually: ${size}`);
  return buf;
};

export function infoHash(torrent: any) {
  logger.debug('Generating infoHash for torrent');
  const info = bencode.encode(torrent.info);
  const hash = crypto.createHash('sha1').update(info).digest();
  logger.info('Computed infoHash');
  return hash;
};

export default { open, size, infoHash };