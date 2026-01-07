const winston = require('winston');
const core = require('@actions/core');

// Configure Winston logger
const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.printf(({ timestamp, level, message }) => {
            return `${timestamp} [${level.toUpperCase()}]: ${message}`;
        })
    ),
    transports: [
        new winston.transports.Console()
    ]
});

// Wrapper to log to both Winston and GitHub Actions Core
const log = {
    info: (message) => {
        logger.info(message);
        core.info(message);
    },
    error: (message, error) => {
        logger.error(`${message} ${error ? error.message : ''}`);
        core.error(`${message} ${error ? error.message : ''}`);
        if (error && error.stack) {
            logger.debug(error.stack);
        }
    },
    warning: (message) => {
        logger.warn(message);
        core.warning(message);
    },
    debug: (message) => {
        logger.debug(message);
        core.debug(message);
    }
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

module.exports = {
    log,
    delay
};
