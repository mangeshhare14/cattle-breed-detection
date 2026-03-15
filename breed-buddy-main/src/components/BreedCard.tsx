import { motion } from "framer-motion";
import { type BreedData } from "@/data/breeds";
import { useBreedImage } from "@/hooks/useBreedImage";

const BreedCard = ({ breed, index }: { breed: BreedData; index: number }) => {
  const image = useBreedImage(breed.image);

  return (
    <motion.div
      className="group overflow-hidden rounded-2xl border border-border/60 bg-card shadow-[0_1px_3px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="aspect-square overflow-hidden bg-secondary/30">
        <img
          src={image}
          alt={breed.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <div className="mb-1 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">{breed.name}</h3>
          <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-medium capitalize text-muted-foreground">
            {breed.type}
          </span>
        </div>
        <p className="mb-2 text-xs italic text-muted-foreground">{breed.scientificName}</p>
        <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {breed.description}
        </p>
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">{breed.origin}</span>
          {breed.milkYield && (
            <span className="font-mono text-primary">{breed.milkYield}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default BreedCard;
