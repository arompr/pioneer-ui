import { create } from "zustand";
import { apiClient } from "@/lib/api-client";
import type {
  CreateLobbyRequest,
  CreateLobbyResponse,
  LobbyResponse,
  PrivatePlayerResponse,
} from "../types";

type LobbyState = {
  lobby: LobbyResponse | null;
  selfPlayer: PrivatePlayerResponse | null;
  isLoading: boolean;
  error: string | null;
};

type LobbyActions = {
  createLobby: (req: CreateLobbyRequest) => Promise<void>;
  reset: () => void;
};

const initialState: LobbyState = {
  lobby: null,
  selfPlayer: null,
  isLoading: false,
  error: null,
};

export const useLobbyStore = create<LobbyState & LobbyActions>((set) => ({
  ...initialState,

  createLobby: async (req) => {
    set({ isLoading: true, error: null });
    try {
      const data = await apiClient.post<CreateLobbyResponse>("/lobby", req);
      set({ lobby: data.lobby, selfPlayer: data.selfPlayer });
    } catch (err) {
      set({ error: err instanceof Error ? err.message : "Failed to create lobby" });
    } finally {
      set({ isLoading: false });
    }
  },

  reset: () => set(initialState),
}));
