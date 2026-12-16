const { StoreBackend } = require('../backend/store');
const { handleApiRequest } = require('../backend/router');

let sharedStore;

function getStore() {
  if (!sharedStore) {
    sharedStore = new StoreBackend();
  }
  return sharedStore;
}

/**
 * Vercel Node.js Serverless Function entry point for all /api/* routes.
 */
module.exports = async function handler(req, res) {
  return handleApiRequest(req, res, getStore());
};
