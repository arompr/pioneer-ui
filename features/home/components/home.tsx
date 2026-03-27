import { useRouter } from "next/navigation";
import { useState } from "react";

export function Home() {
  const [gameCode, setGameCode] = useState("");
  const router = useRouter();

  function handleJoin(e: React.SubmitEvent) {
    e.preventDefault();
    console.log(gameCode);
    // TODO: navigate to game with code
  }

  function handleCreate() {
    router.push("/create-game");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-950 px-4">
      <div className="flex flex-col items-center gap-10">
        {/* Title */}
        <div className="text-center">
          <div className="mb-2 flex items-center justify-center gap-3 text-5xl">
            <span>⛰️</span>
            <span>🌲</span>
            <span>🌾</span>
            <span>🧱</span>
            <span>🐑</span>
          </div>
          <h1 className="text-8xl font-black tracking-widest text-amber-300 drop-shadow-[0_4px_24px_rgba(251,191,36,0.4)]">
            PIONEERS
          </h1>
          <p className="mt-3 text-lg font-medium tracking-wide text-stone-400">
            Settle, trade &amp; conquer the new world!
          </p>
        </div>

        {/* Card */}
        <div className="w-full max-w-sm rounded-2xl border border-stone-700 bg-stone-900/80 p-8 shadow-2xl backdrop-blur-sm">
          {/* Join game */}
          <form onSubmit={handleJoin} className="flex flex-col gap-3">
            <input
              id="gamePin"
              type="text"
              value={gameCode}
              onChange={(e) => setGameCode(e.target.value.toUpperCase())}
              placeholder="Game PIN"
              maxLength={6}
              autoComplete="off"
              className="w-full rounded-xl border border-stone-600 bg-stone-800 px-4 py-3 text-center font-black text-amber-300 placeholder:text-stone-600 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 focus:outline-none"
            />
            <button
              type="submit"
              disabled={gameCode.trim().length === 0}
              className="w-full rounded-xl bg-amber-500 py-3 font-bold text-stone-950 transition-all hover:bg-amber-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Join Game
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-stone-700" />
            <span className="text-sm font-medium text-stone-500">or</span>
            <div className="h-px flex-1 bg-stone-700" />
          </div>

          {/* Create game */}
          <button
            onClick={handleCreate}
            className="w-full rounded-xl border-2 border-amber-600 py-3 font-bold text-amber-400 transition-all hover:border-amber-400 hover:bg-amber-500/10 hover:text-amber-300 active:scale-95"
          >
            Create New Game
          </button>
        </div>
      </div>
    </div>
  );
}
