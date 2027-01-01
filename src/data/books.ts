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
export const BOOKS: BookItem[] = [
  {
    id: 'hap-1',
    code: 'PCI BP101T - 147 PAGES',
    title: 'Human Anatomy & Physiology - I: Exam-Ready Revision & Solved Q&A Guide',
    desc: '70 exam-style solved Q&As, 75 high-yield MCQs, 15 Atlas diagrams, 5 hand-drawn pencil sketches, and 3 full solved 75-mark university papers.',
    priceInr: 49,
    savings: 'Save Rs. 100 (67% off vs. Kindle)',
    razorpayUrl: 'https://rzp.io/rzp/6eHxZiq',
    amazonUrl: 'https://link.amazon/B0gMNnjOU',
    // coverImage: '/books/hap-1/cover.jpg',
    // samplePages: ['/books/hap-1/sample-1.jpg', '/books/hap-1/sample-2.jpg'],
  },
  {
    id: 'gpat-pyqs',
    code: 'GPAT 2021-2024 - 166 PAGES',
    title: 'GPAT Previous Years Solved MCQs: Subject-Wise Question Bank',
    desc: '219 verified subject-wise GPAT PYQs organized for rapid revision with clear concept-backed explanations.',
    priceInr: 29,
    savings: 'Save Rs. 154 (84% off vs. Rs. 183 Kindle)',
    razorpayUrl: 'https://rzp.io/rzp/OTPY1ep',
    amazonUrl: 'https://www.amazon.in/dp/B0HWMR8GRT',
    // coverImage: '/books/gpat-pyqs/cover.jpg',
    // samplePages: ['/books/gpat-pyqs/sample-1.jpg'],
  },
];
