
export enum Category {
  PREM = 'প্রেম',
  BIROHO = 'বিরহ',
  JIBON = 'জীবন',
  DESH = 'দেশ',
  ATMA = 'আত্মা',
  PROKRITI = 'প্রকৃতি'
}

export interface Poem {
  id: string;
  slug: string;
  title: string;
  content: string;
  category: Category;
  date: string; // ISO format or string
  year: number;
  isFeatured?: boolean;
}

export interface ReaderSettings {
  isDarkMode: boolean;
  fontSize: number; // in pixels
  lineHeight: number; // multiplier
}
