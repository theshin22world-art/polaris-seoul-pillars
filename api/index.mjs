// Serverless Entry Adapter (Vercel / Node HTTP Handler Compatible)
import { createAppServer } from '../server.mjs';

const server = createAppServer();

export default function handler(req, res) {
  server.emit('request', req, res);
}
