import "dotenv/config";
import app from './src/app.js';

const BASE_PORT = Number(process.env.PORT) || 3000;

let server;

const startServer = () => {
    server = app.listen(3000, () => {
        console.log(`Server is running on http://localhost:3000`);
    });
};

startServer();