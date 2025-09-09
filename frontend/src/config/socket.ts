import type { ClientToServerEvents, ServerToClientEvents } from '@shared/types/globals';
import { io, Socket } from 'socket.io-client';

let socketInstance: Socket<ServerToClientEvents, ClientToServerEvents> | null = null;

export function getSocket(): Socket<ServerToClientEvents, ClientToServerEvents> {
	if (!socketInstance) {
		socketInstance = io({ path: '/socket.io' });
	}
	return socketInstance;
}
