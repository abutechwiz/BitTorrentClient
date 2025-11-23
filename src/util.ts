'use strict';

import crypto from 'crypto';
import { logger } from './logger.js';

let id: Buffer | null = null;

export function genId() {
  if (!id) {
    logger.debug('Generating new peer id');
    id = crypto.randomBytes(20);
    Buffer.from('-AB0001-').copy(id, 0);
  }
  return id;
}