const path = require('path');
const dotenv = require('dotenv');

dotenv.config({
  path: path.resolve(__dirname, '../.env'),
  quiet: true,
});

const REQUIRED_VARIABLES = ['BASE_URL', 'SAUCE_USERNAME', 'SAUCE_PASSWORD'];

function readRequired(name) {
  const value = process.env[name];
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }
  return value.trim();
}

const missing = REQUIRED_VARIABLES.filter((name) => readRequired(name) === null);

if (missing.length > 0) {
  throw new Error(
    `Missing required environment variable(s): ${missing.join(', ')}. Copy .env.example to .env and set each value.`
  );
}

const baseURL = readRequired('BASE_URL');

let parsedBaseUrl;
try {
  parsedBaseUrl = new URL(baseURL);
} catch {
  throw new Error(`BASE_URL must be a valid http or https URL. Received "${baseURL}".`);
}

if (parsedBaseUrl.protocol !== 'http:' && parsedBaseUrl.protocol !== 'https:') {
  throw new Error(`BASE_URL must be a valid http or https URL. Received "${baseURL}".`);
}

module.exports = {
  baseURL,
  username: readRequired('SAUCE_USERNAME'),
  password: readRequired('SAUCE_PASSWORD'),
};
