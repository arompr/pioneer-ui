"use client";

import { useState } from "react";
import { useLobbyStore } from "../store/lobbyStore";

export function CreateGame() {
  const [hostName, setHostName] = useState("");
  const { createLobby, isLoading, error, lobby } = useLobbyStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createLobby({ hostName: hostName.trim(), gameMode: "BASE" });
  };

  if (lobby) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-stone-950 px-4">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <div className="text-center">
            <h1 className="text-4xl font-black tracking-wide text-amber-300">Lobby Created!</h1>
            <p className="mt-2 text-sm text-stone-400">Share the code with your friends</p>
          </div>
          <div className="rounded-2xl border border-stone-700 bg-stone-900/80 p-8 shadow-2xl text-center">
            <p className="text-xs text-stone-500 uppercase tracking-widest mb-2">Lobby ID</p>
            <p className="text-2xl font-bold text-amber-300 break-all">{lobby.id}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-950 px-4">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="text-center">
          <h1 className="text-4xl font-black tracking-wide text-amber-300">Create Game</h1>
          <p className="mt-2 text-sm text-stone-400">Set up your game and invite friends</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-stone-700 bg-stone-900/80 p-8 shadow-2xl flex flex-col gap-5"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="hostName" className="text-sm font-medium text-stone-300">
              Your name
            </label>
            <input
              id="hostName"
              type="text"
              value={hostName}
              onChange={(e) => setHostName(e.target.value)}
              placeholder="Enter your name"
              required
              className="rounded-lg border border-stone-600 bg-stone-800 px-4 py-2.5 text-stone-100 placeholder-stone-500 focus:border-amber-400 focus:outline-none focus:ring-1 focus:ring-amber-400"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading || !hostName.trim()}
            className="rounded-lg bg-amber-400 px-4 py-2.5 font-bold text-stone-900 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Creating…" : "Create Lobby"}
          </button>
        </form>
      </div>
    </div>
  );
}
