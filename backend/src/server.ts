import type { ClientToServerEvents, GlobalState, Player, ServerToClientEvents } from '@shared/types/globals';
import cors from 'cors';
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { MAX_PLAYERS, MAX_ROUNDS } from '../../shared/constants';

const app = express();
app.use(cors());

const server = createServer(app);

const io = new Server<ClientToServerEvents, ServerToClientEvents>(server, {
  cors: { origin: 'http://localhost:5173' },
  path: '/socket.io',
});

const globalState: GlobalState = {
  players: [],
  allPlayersReady: false,
  isGameStarted: false,
  isGameEnded: false,
  turn: 0,
  round: 1,
};

io.on('connection', (socket) => {
  console.log('Player connected:', socket.id);

  socket.on('join', (name: string) => {
    const player: Player = {
      id: socket.id,
      name,
      score: 0,
      isReady: false,
    };

    if (!globalState.players.some((p) => p.id === socket.id)) {
      globalState.players.push(player);
    }

    globalState.allPlayersReady =
      globalState.players.length === MAX_PLAYERS && globalState.players.every((p) => p.isReady);

    io.emit('state', globalState);
    io.emit('readyChanged', globalState.players);

    if (globalState.isGameStarted) {
      const nextPlayer = globalState.players[globalState.turn];
      if (nextPlayer) io.to(nextPlayer.id).emit('yourTurn');
    }
  });

  socket.on('set_ready', (ready: boolean) => {
    const player = globalState.players.find((p) => p.id === socket.id);
    if (player) {
      player.isReady = ready;
      globalState.allPlayersReady =
        globalState.players.length === MAX_PLAYERS && globalState.players.every((p) => p.isReady);
      io.emit('readyChanged', globalState.players);
      io.emit('state', globalState);
    }
  });

  socket.on('start', () => {
    if (
      globalState.players.length === MAX_PLAYERS &&
      globalState.players[0] &&
      globalState.players[0].id === socket.id &&
      !globalState.isGameStarted &&
      globalState.allPlayersReady
    ) {
      globalState.isGameStarted = true;
      globalState.isGameEnded = false;
      globalState.round = 1;
      globalState.turn = 0;

      io.emit('state', globalState);

      const nextPlayer = globalState.players[globalState.turn];

      if (nextPlayer) io.to(nextPlayer.id).emit('yourTurn');
    }
  });

  socket.on('action', () => {
    if (!globalState.isGameStarted || globalState.players.length === 0 || globalState.isGameEnded) return;

    const currentPlayer = globalState.players[globalState.turn];
    if (!currentPlayer || currentPlayer.id !== socket.id) return;

    currentPlayer.score += 1;

    let nextTurn = (globalState.turn + 1) % globalState.players.length;
    let nextRound = globalState.round;
    let isGameEnded = !!globalState.isGameEnded;

    if (nextTurn === 0) {
      nextRound = globalState.round + 1;
      if (nextRound > MAX_ROUNDS) {
        isGameEnded = true;
      }
    }

    globalState.turn = nextTurn;
    globalState.round = isGameEnded ? globalState.round : nextRound;
    globalState.isGameEnded = isGameEnded;

    io.emit('state', globalState);

    const nextPlayer = globalState.players[globalState.turn];
    if (nextPlayer && !globalState.isGameEnded) io.to(nextPlayer.id).emit('yourTurn');
  });

  socket.on('disconnect', () => {
    globalState.players = globalState.players.filter((p) => p.id !== socket.id);

    if (globalState.isGameStarted) {
      globalState.isGameStarted = false;
      globalState.isGameEnded = false;
      globalState.turn = 0;
      globalState.round = 1;
    }

    io.emit('state', globalState);

    if (globalState.isGameStarted && globalState.players.length > 0) {
      const remainingPlayer = globalState.players[globalState.turn];

      if (remainingPlayer) io.to(remainingPlayer.id).emit('yourTurn');
    }
  });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
