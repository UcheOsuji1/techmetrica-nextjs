const REQUIRED_ENV_VARS = [
  'HOST',
  'PORT',
  'HOSTNAME',
  'CONSUL_PORT',
  'CONSUL_HOST',
  'MONGO_PORT',
  'MONGO_HOST',
  'MONGO_USERNAME',
  'MONGO_PASSWORD',
  'DB_NAME',
  'LOG_LEVEL',
];

REQUIRED_ENV_VARS.forEach((variable) => {
  if (!process.env[variable]) {
    throw new Error(`${variable} environment variable not set`);
  }
});

const PORT = process.env.PORT;
const HOST = process.env.HOST;
const HOSTNAME = process.env.HOSTNAME;
const MONGO_PORT = process.env.MONGO_PORT;
const MONGO_HOST = process.env.MONGO_HOST;
const MONGO_USERNAME = process.env.MONGO_USERNAME;
const MONGO_PASSWORD = process.env.MONGO_PASSWORD;
const DB_NAME = process.env.DB_NAME;
const LOG_LEVEL = process.env.LOG_LEVEL;

export {
  PORT,
  HOST,
  HOSTNAME,
  MONGO_PORT,
  MONGO_HOST,
  MONGO_USERNAME,
  MONGO_PASSWORD,
  DB_NAME,
  LOG_LEVEL,
};
