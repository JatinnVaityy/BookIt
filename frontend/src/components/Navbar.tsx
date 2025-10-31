import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const nav = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      nav(`/?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow flex-shrink-0 h-16 flex items-center">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between w-full">
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="/image.png"
            alt="Logo"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <form onSubmit={handleSearch} className="flex items-center space-x-2">
          <input
            type="text"
            placeholder="Search experiences"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-yellow-400"
          />
          <button
            type="submit"
            className="bg-yellow-400 px-3 py-1 rounded-md text-sm font-medium hover:bg-yellow-500"
          >
            Search
          </button>
        </form>
      </div>
    </header>
  );
}
