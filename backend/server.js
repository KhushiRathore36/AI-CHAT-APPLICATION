// Loads environment variables from a .env file into process.env.
import dotenv from 'dotenv';
dotenv.config();
// Node's built-in module to create an HTTP server.
import http from 'http';
import app from './app.js';
import connect from './db/db.js';
connect();
// First, it checks for Port in your .env file (but note: .env variables are case-sensitive, so it should be PORT not Port).
// If not found, defaults to 3000.
const port=process.env.Port || 3000;
// This creates an HTTP server that will use your Express app to handle requests.
const server=http.createServer(app);
// This starts the server and listens on the given port. Once running, it logs the message.
server.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});