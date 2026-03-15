import { motion } from "framer-motion";
import { MapPin, Dna, Milk, Tag } from "lucide-react";

interface Result {
  breed: string;
  confidence: number;
  type: "cattle" | "buffalo";
  origin: string;
  scientificName: string;
  traits: string[];
  milkYield: string;
}

const SpecimenReport = ({ result, imageUrl }: { result: Result; imageUrl: string }) => {
  return (
    <motion.div
      className="mt-10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Specimen Report
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Header Card */}
      <div className="mb-4 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-[0_1px_3px_rgba(0,0,0,0.05),0_10px_15px_-3px_rgba(0,0,0,0.02)]">
        <div className="flex flex-col sm:flex-row">
          <div className="aspect-square w-full shrink-0 overflow-hidden bg-secondary/30 sm:w-48">
            <img src={imageUrl} alt={result.breed} className="h-full w-full object-cover" />
          </div>
          <div className="flex flex-1 flex-col justify-center px-6 py-5">
            <p className="mb-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Identified Breed
            </p>
            <h2 className="mb-1 text-2xl font-semibold tracking-tight text-foreground">
              {result.breed}
            </h2>
            <p className="mb-3 text-sm italic text-muted-foreground">{result.scientificName}</p>
            <div className="flex items-center gap-4">
              <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-sm font-semibold text-primary">
                {result.confidence}% match
              </span>
              <span className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium capitalize text-secondary-foreground">
                {result.type}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {/* Origin */}
        <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10">
            <MapPin className="h-4 w-4 text-accent" />
          </div>
          <p className="mb-0.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">Origin</p>
          <p className="text-lg font-semibold text-foreground">{result.origin}</p>
        </div>

        {/* Milk Yield */}
        <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <Milk className="h-4 w-4 text-primary" />
          </div>
          <p className="mb-0.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">Milk Yield</p>
          <p className="text-lg font-semibold text-foreground">{result.milkYield}</p>
        </div>

        {/* Type */}
        <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
            <Dna className="h-4 w-4 text-secondary-foreground" />
          </div>
          <p className="mb-0.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">Classification</p>
          <p className="text-lg font-semibold capitalize text-foreground">{result.type}</p>
        </div>
      </div>

      {/* Traits */}
      <div className="mt-4 rounded-2xl border border-border/60 bg-card p-6 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="mb-4 flex items-center gap-2">
          <Tag className="h-4 w-4 text-muted-foreground" />
          <p className="text-sm font-semibold text-foreground">Physical Traits</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {result.traits.map((trait) => (
            <span
              key={trait}
              className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground"
            >
              {trait}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default SpecimenReport;
