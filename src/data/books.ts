export interface BookItem {
  id: string;
  title: string;
  code: string;
  description: string;
  priceInr: number;
  savingsText?: string;
  razorpayUrl: string;
  kindleUrl?: string;
  coverImage?: string;
}

export const BOOKS: BookItem[] = [];
export const books = BOOKS;
