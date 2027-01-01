export interface BookItem {
  id: string;
  code: string;
  title: string;
  desc: string;
  priceInr: number;
  savings: string;
  razorpayUrl: string;
  amazonUrl?: string;
  coverImage?: string;
  samplePages?: string[];
}

// Edit, delete, or add new books right here.
// Put cover/sample images inside public/books/<folder>/ and list their paths below.
export const BOOKS: BookItem[] = [];
