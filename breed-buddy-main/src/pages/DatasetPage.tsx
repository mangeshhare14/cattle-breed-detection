import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { breeds } from "@/data/breeds";
import Navbar from "@/components/Navbar";
import BreedCard from "@/components/BreedCard";

type FilterType = "all" | "cattle" | "buffalo";

const DatasetPage = () => {
  const [filter, setFilter] = useState<FilterType>("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return breeds.filter((b) => {
      const matchType = filter === "all" || b.type === filter;
      const matchSearch =
        !search ||
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.origin.toLowerCase().includes(search.toLowerCase());
      return matchType && matchSearch;
    });
  }, [filter, search]);

  const filters: { label: string; value: FilterType; sub: string }[] = [
    { label: "All Breeds", value: "all", sub: `${breeds.length} specimens` },
    { label: "Bos Indicus", value: "cattle", sub: "Cattle" },
    { label: "Bubalus Bubalis", value: "buffalo", sub: "Buffalo" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-28">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="mb-2 text-3xl font-semibold tracking-tight text-foreground">
            Breed Dataset
          </h1>
          <p className="mb-8 text-muted-foreground">
            Browse the curated collection of Indian cattle and buffalo breeds.
          </p>
        </motion.div>

        {/* Controls */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  filter === f.value
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search breeds..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 w-full rounded-full border-none bg-secondary pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 sm:w-64"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((breed, i) => (
            <BreedCard key={breed.id} breed={breed} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-muted-foreground">No breeds found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DatasetPage;
