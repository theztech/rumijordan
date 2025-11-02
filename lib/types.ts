import { StaticImageData } from "next/image";

type MenuItem = { name: string; price: string; description?: string };
export type MenuSection = {
  label: string;
  illustration?: string | StaticImageData;
  illustrationPos?: "start" | "end";
  items: MenuItem[];
};
