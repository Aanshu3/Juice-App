// app/lib/definitions.ts

export type Ingredient = {
  id: number;
  created_at: string;
  name: string;
  category: string | null;
  image_url: string | null;
};