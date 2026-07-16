export default function SearchBar({ search, setSearch }) {
  return (
    <div className="max-w-7xl mx-auto px-6 mt-10">
      <input
        type="text"
        placeholder="Search posters..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-5 py-4 text-white placeholder-zinc-500 focus:outline-none focus:border-yellow-400 transition"
      />
    </div>
  );
}