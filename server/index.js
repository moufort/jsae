import { argv } from 'node:process';
import http from 'http';
import { env } from 'node:process';
import express from 'express';
import { Server as IOServer } from 'socket.io';

const firstName = argv[2];
const fileOptions = { root: process.cwd() };

const port = env.PORT || 8080;

const app = express();
const httpServer = http.createServer(app);

const io = new IOServer(httpServer);
io.on('connection', socket => {
	console.log(`Nouvelle connexion du client ${socket.id}`);

	socket.on('disconnect', () => {
		console.log(`Déconnexion du client ${socket.id}`);
	});
});

app.use(express.static('./client/public/'));

app.use((req, res, next) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
	next(); // passe au middleware suivant
});

httpServer.listen(port, () => {
	console.log(`Think ${firstName}, Think !`);
	console.log(`HOME ${port}`);
});

setIn;
