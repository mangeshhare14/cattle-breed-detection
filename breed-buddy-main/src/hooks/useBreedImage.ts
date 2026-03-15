import girCow from "@/assets/gir-cow.jpg";
import sahiwalCow from "@/assets/sahiwal-cow.jpg";
import tharparkarCow from "@/assets/tharparkar-cow.jpg";
import redSindhi from "@/assets/red-sindhi.jpg";
import kangayam from "@/assets/kangayam.jpg";
import murrahBuffalo from "@/assets/murrah-buffalo.jpg";
import jaffarabadi from "@/assets/jaffarabadi.jpg";

const imageMap: Record<string, string> = {
  "gir-cow": girCow,
  "sahiwal-cow": sahiwalCow,
  "tharparkar-cow": tharparkarCow,
  "red-sindhi": redSindhi,
  "kangayam": kangayam,
  "murrah-buffalo": murrahBuffalo,
  "jaffarabadi": jaffarabadi,
};

export function useBreedImage(key: string): string {
  return imageMap[key] || "";
}
