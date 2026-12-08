import { type ImageSource } from "expo-image";

export type categories = {
  image: ImageSource;
  label: string;
  link?: string | null;
};
