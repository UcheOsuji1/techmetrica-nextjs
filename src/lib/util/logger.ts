/* import winston from 'winston';
import path from 'path';

import { LOG_LEVEL } from './config';

// Common Logging Components
const timestampFormat = winston.format.timestamp();
const errorFormat = winston.format.errors({ stack: true });
const jsonFormat = winston.format.json();

const createLoggerFormat = (label: string): winston.Logform.Format => {
    return winston.format.printf(({ level, message, timestamp }) => {
        return `${timestamp} [${label}] ${level}: ${message}`;
    });
};

const commonTransports = (category: string): winston.transport[] => [
    new winston.transports.Console(),
    new winston.transports.File({
        filename: path.join(__dirname, `../../logs/${category}.log`),
    }),
];

const exceptionHandlers: winston.transport[] = [
    new winston.transports.File({
        filename: path.join(__dirname, `../../logs/exceptions.log`),
        format: winston.format.combine(
            timestampFormat,
            errorFormat,
            jsonFormat,
        ),
    }),
];

const createLogger = (category: string): winston.Logger => {
    return winston.createLogger({
        level: LOG_LEVEL,
        format: winston.format.combine(
            timestampFormat,
            errorFormat,
            createLoggerFormat(
                category.charAt(0).toUpperCase() + category.slice(1),
            ),
        ),
        transports: commonTransports(category),
        exceptionHandlers: exceptionHandlers,
    });
};

// Export the loggers
export const controllerLogger: winston.Logger = createLogger('controller');
export const serviceLogger: winston.Logger = createLogger('service');
export const serverLogger: winston.Logger = createLogger('server');
 */
