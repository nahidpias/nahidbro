
import { Category, Poem } from '../types';

export const poems: Poem[] = [
  { id: '1', slug: 'brishti-amar-dukhkho', title: 'বৃষ্টি আমার দুঃখ', content: `মেঘের আনাগোনা এখন অনেক বেশি,\nহৃদয়টা মেঘের সাথে করছে যে মেঘমেষি।\nএকলা বসে জানলার ধারে কি ভাবি আমি,\nবৃষ্টির প্রতিটি ফোঁটা যেন অনেক দামী।`, category: Category.BIROHO, date: '2023-10-12', year: 2023, isFeatured: true },
  { id: '2', slug: 'swadhinotar-gaan', title: 'স্বাধীনতার গান', content: `রক্তে রাঙানো সেই সব পথ,\nছুটে চলেছিলো বীরের রথ।\nপতাকাটা ওড়ে আকাশে মুক্তভাবে,\nবাংলার জয় গান গাবো সগর্বে।`, category: Category.DESH, date: '2024-03-26', year: 2024, isFeatured: true },
  { id: '3', slug: 'shunnyota', title: 'শূন্যতা', content: `আকাশের বুক ফেটে আর্তনাদ ওঠে,\nজোছনার আলো কেন মেঘেদের মাঝে তটে?`, category: Category.JIBON, date: '2022-12-05', year: 2022, isFeatured: false },
  { id: '4', slug: 'prothome-prem', title: 'প্রথমে প্রেম', content: `প্রথম দেখার সেই মৃদু হাসিটি,\nবুকেতে জ্বালিয়েছিল মায়াবী বাতি।`, category: Category.PREM, date: '2024-02-14', year: 2024, isFeatured: true },
  { id: '5', slug: 'ghashphul', title: 'ঘাসফুল', content: `পায়ের তলায় নরম সবুজ ঘাস,\nপ্রকৃতির কোলে নেই কোনো দীর্ঘশ্বাস।`, category: Category.PROKRITI, date: '2021-05-20', year: 2021, isFeatured: false },
  { id: '6', slug: 'nicchup-shohor', title: 'নিশ্চুপ শহর', content: `শহরের রাস্তায় যখন রাত নামে,\nঅচেনা মানুষেরা হারায় নিজ নিজ ধামে।`, category: Category.JIBON, date: '2023-01-10', year: 2023 },
  { id: '7', slug: 'neel-akash', title: 'নীল আকাশ', content: `বিশাল ওই নীল দিগন্ত জুড়ে,\nমেঘেরা ওড়ে দূর থেকে বহুদূরে।`, category: Category.PROKRITI, date: '2023-05-15', year: 2023 },
  { id: '8', slug: 'smritir-shekol', title: 'স্মৃতির শিকল', content: `বাঁধতে চেয়েও বাঁধা গেল না সময়কে,\nখুঁজে পাই কেবল হারানো সেই বিনয়কে।`, category: Category.BIROHO, date: '2022-11-20', year: 2022 },
  { id: '9', slug: 'matir-tan', title: 'মাটির টান', content: `গ্রামে ফেলে আসা সেই ধূলিমাখা পথ,\nস্বপ্নগুলো যেখানে ছিল এক একটি রথ।`, category: Category.DESH, date: '2023-12-16', year: 2023 },
  { id: '10', slug: 'hridoyer-kobita', title: 'হৃদয়ের কবিতা', content: `শব্দগুলো যখন বিদ্রোহ করে মনে,\nকবিতা হয়ে ঝরে পড়ে নিভৃত ক্ষণে।`, category: Category.ATMA, date: '2024-01-01', year: 2024 },
  // Fix: Removed duplicate 'title' property
  { id: '11', slug: 'grohon', title: 'গ্রহণ', content: `চাঁদের গায়ে আজ কালোর ছায়া,\nতুমিও কি আমায় দেবে না আর মায়া?`, category: Category.PREM, date: '2023-08-12', year: 2023 },
  { id: '12', slug: 'joddhar-gaan', title: 'যোদ্ধার গান', content: `মরার আগে মরতে চাই না আমি,\nসংগ্রামই তো জীবনের কাছে দামী।`, category: Category.JIBON, date: '2024-04-10', year: 2024 },
  { id: '13', slug: 'shiter-shokal', title: 'শীতের সকাল', content: `কুয়াশা ভেজা ভোরে রোদের ঝিলিক,\nসবুজ পাতায় জমা শিশিরের তিলক।`, category: Category.PROKRITI, date: '2022-12-25', year: 2022 },
  { id: '14', slug: 'dukkho-bilash', title: 'দুঃখ বিলাস', content: `কাঁদতে হাসতে শিখে গেছি বেশ,\nআমার ভেতরে এক বিষাদের রেশ।`, category: Category.BIROHO, date: '2023-07-04', year: 2023 },
  { id: '15', slug: 'obimaner-nodi', title: 'অভিমানের নদী', content: `জোয়ার ভাটায় খেলা করে অভিমান,\nহৃদয় কূলে খুঁজে পাই না পরিত্রাণ।`, category: Category.PREM, date: '2024-05-01', year: 2024 },
  { id: '16', slug: 'jonakir-alo', title: 'জোনাকির আলো', content: `অন্ধকারেও যে আলোর মিছিল দেখি,\nজীবনটাকে তবে কি মিথ্যেই লেখি?`, category: Category.ATMA, date: '2021-09-30', year: 2021 },
  { id: '17', slug: 'porichoy', title: 'পরিচয়', content: `আমি কে? সে তো খুঁজছি চিরকাল,\nসময়ের স্রোতে ভাসছে আমার পাল।`, category: Category.ATMA, date: '2022-06-15', year: 2022 },
  { id: '18', slug: 'vhorer-pakhi', title: 'ভোরের পাখি', content: `ঘুম ভেঙে দেখি আলোর ইশারা,\nজেগে ওঠে পৃথিবী, হয়ে ওঠে মাতোয়ারা।`, category: Category.PROKRITI, date: '2023-03-20', year: 2023 },
  { id: '19', slug: 'shrabon-ghata', title: 'শ্রাবণ ঘনঘটা', content: `টিনের চালে বৃষ্টির অবিরাম সুর,\nমনটা আজ কেন হতে চায় ভবঘুরে?`, category: Category.BIROHO, date: '2024-07-15', year: 2024 },
  { id: '20', slug: 'shesh-bicchar', title: 'শেষ বিচার', content: `সময়ের আয়নায় দাঁড়িয়ে যখন দেখি,\nনিজেকেই নিজে বড় অচেনা মনে লখি।`, category: Category.JIBON, date: '2024-08-01', year: 2024 }
];
