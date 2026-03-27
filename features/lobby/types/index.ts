export type LobbyGameMode = "BASE";

export type PlayerStatus = "PENDING" | "READY";

export type LobbyStatus =
  | "WAITING_FOR_PLAYERS"
  | "READY_TO_START"
  | "IN_GAME"
  | "CLOSED";

export type PlayerResponse = {
  id: string;
  name: string;
  status: PlayerStatus;
  isHost: boolean;
};

export type PrivatePlayerResponse = {
  token: string;
  id: string;
  name: string;
  isHost: boolean;
};

export type LobbyConfigResponse = {
  gameMode: LobbyGameMode;
  minPlayers: number;
  maxPlayers: number;
};

export type LobbyResponse = {
  id: string;
  status: LobbyStatus;
  players: PlayerResponse[];
  config: LobbyConfigResponse;
};

export type CreateLobbyRequest = {
  hostName: string;
  gameMode: LobbyGameMode;
};

export type CreateLobbyResponse = {
  lobby: LobbyResponse;
  selfPlayer: PrivatePlayerResponse;
};
