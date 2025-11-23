import winston from 'winston';

const { combine, timestamp, printf, colorize } = winston.format;

const simpleFormat = printf(({ level, message, timestamp }) => {
  return `${timestamp} [${level}] ${message}`;
});

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'debug',
  format: combine(
    timestamp(),
    colorize({ all: true }),
    simpleFormat
  ),
  transports: [new winston.transports.Console()]
});

export default logger;
