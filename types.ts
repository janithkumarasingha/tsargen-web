export interface SubCompany {
  id: string;
  name: string;
  shortName: string; // Used for mobile or small spaces
  description: string;
  category: string; // e.g., "Software", "Book Store"
  url: string;
  imageUrl: string;
  color: string; // Accent color
}