import React from "react";
import { Camera, Search, Heart } from "lucide-react";

const Navbar = ({
  onSearch,
  query,
  setQuery,
  favrouits,
  showFavrouits,
  setshowFavrouits,
}) => {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-zinc-950/80 border-b border-white/10 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">

        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0 cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg">
            <Camera size={22} className="text-white" />
          </div>

          <div className="hidden sm:flex flex-col">
            <h1 className="text-lg font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
              AkhilPix
            </h1>
            <span className="text-[11px] text-gray-400">
              Beautiful Images
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-2xl">
          <div className="relative">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSearch()}
              placeholder="Search photos, nature, travel..."
              className="w-full h-11 rounded-full bg-zinc-900 border border-zinc-700 pl-11 pr-24 text-white placeholder:text-gray-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 outline-none transition-all duration-300"
            />

            <button
              onClick={onSearch}
              className="absolute right-1 top-1/2 -translate-y-1/2 h-9 px-5 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-medium hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Go
            </button>

          </div>
        </div>

        {/* Favourite */}
        <button
          onClick={() => setshowFavrouits((prev) => !prev)}
          className={`relative flex items-center justify-center gap-2 h-11 px-5 rounded-full transition-all duration-300 shadow-lg ${
            showFavrouits
              ? "bg-red-500 text-white"
              : "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white hover:scale-105"
          }`}
        >
          <Heart
            size={18}
            fill={showFavrouits ? "currentColor" : "none"}
          />

          <span className="hidden md:block font-medium">
            Favourite
          </span>

          {favrouits.length > 0 && (
            <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-red-500 border-2 border-zinc-900 text-white text-xs flex items-center justify-center font-semibold">
              {favrouits.length}
            </span>
          )}
        </button>

      </div>
    </nav>
  );
};

export default Navbar;