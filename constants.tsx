
import React from 'react';

export const ICONS = {
  SEARCH: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  SUN: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z" />
    </svg>
  ),
  MOON: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  ),
  FACEBOOK: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  ),
  TWITTER: (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  COPY: (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
};

export const POET_INFO = {
  name: "নাহিদ আল আসাদ পিয়াস",
  tagline: "শব্দের কারিগর ও জীবনপথের পথিক",
  philosophy: "কবিতা আমার কাছে শুধু কিছু শব্দের গাঁথুনি নয়, বরং আত্মার দীর্ঘশ্বাস আর আনন্দের প্রতিধ্বনি। আমি বিশ্বাস করি, পৃথিবীর প্রতিটি মানুষই তার গভীরে এক একটি অপ্রকাশিত কবিতা নিয়ে বাঁচে। আমার লক্ষ্য সেই অব্যক্ত আবেগগুলোকে ভাষার রূপ দেওয়া। প্রতিটি পঙ্ক্তি যেন পাঠকের হৃদয়ে এক একটি স্মৃতির জানলা খুলে দেয়।",
  bio: "নাহিদ আল আসাদ পিয়াস বাংলাদেশের সমসাময়িক সাহিত্যের এক উজ্জ্বল নক্ষত্র। তাঁর লেখায় ফুটে ওঠে নাগরিক জীবনের ক্লান্তি, প্রেমের শুদ্ধতা এবং শিকড়ের টান। তিনি মনে করেন, সাহিত্যের কাজ কেবল আনন্দ দেওয়া নয়, বরং মানুষকে নিজের ভেতরে উঁকি দিতে বাধ্য করা। ছোটবেলা থেকেই প্রকৃতির রূপ আর মানুষের বিচিত্র অনুভূতি তাঁকে উদ্বুদ্ধ করেছে কলম ধরতে। তাঁর প্রতিটি শব্দ যেন এক একটি জীবন দর্শনের প্রতিচ্ছবি।",
  lifeStory: {
    earlyLife: "পৈতৃক নিবাস ও শৈশবের দিনগুলো কেটেছে বাংলার শ্যামল প্রকৃতিতে। সেখানে বৃষ্টির ছন্দ আর মাটির সোঁদা গন্ধ তাঁর কবিতার প্রথম শিক্ষক।",
    education: "সাহিত্য ও নন্দনতত্ত্বের প্রতি অদম্য কৌতূহল থেকে তিনি উচ্চশিক্ষা গ্রহণ করেছেন এবং নিয়মিত বিশ্বসাহিত্যের নিবিড় পাঠে নিজেকে সমৃদ্ধ করছেন।",
    vision: "তিনি চান তাঁর কবিতা যেন আগামী প্রজন্মের কাছে একটি সময়ের দলিল হয়ে থাকে, যা থেকে তারা আমাদের যাপিত জীবনের আনন্দ ও যন্ত্রণার হদিস পাবে।"
  },
  social: {
    facebook: "https://facebook.com/nahidpiyas",
    twitter: "https://twitter.com/nahidpiyas",
    instagram: "https://instagram.com/nahidpiyas",
    email: "contact@nahidpiyas.com"
  }
};
