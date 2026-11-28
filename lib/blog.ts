import type { ImageKey } from './images';

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  category: string;
  readTime: string;
  keywords: string[];
  image: ImageKey;
  sections: { h: string; p: string[]; list?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: 'laptop-repair-cost-in-delhi',
    image: 'repairHands',
    title: 'Laptop Repair Cost in Delhi (2026 Price Guide)',
    description: 'How much does laptop repair cost in Delhi? Updated prices for screen, battery, keyboard, motherboard and SSD upgrades — and how to avoid overpaying.',
    date: '2026-11-20',
    category: 'Repair Guides',
    readTime: '6 min',
    keywords: ['laptop repair cost delhi', 'laptop screen price', 'motherboard repair cost'],
    sections: [
      { h: 'Why repair prices vary so much in Delhi', p: ['Walk through Nehru Place and you will hear five different prices for the same repair. The difference usually comes down to part quality (genuine vs. copy), whether the shop does chip-level repair or just swaps boards, and what warranty you get.'] },
      { h: 'Typical laptop repair prices in 2026', p: ['These are typical starting prices across Delhi for mainstream Windows laptops:'], list: ['Screen replacement: ₹2,499 – ₹8,000', 'Battery replacement: ₹1,799 – ₹4,500', 'Keyboard replacement: ₹1,299 – ₹3,500', 'Motherboard chip-level repair: ₹2,999 – ₹9,000', 'SSD upgrade (with data transfer): ₹2,199 – ₹6,000', 'Windows installation: ₹599 – ₹1,000'] },
      { h: 'How to avoid overpaying', p: ['Always ask for a written quote before work begins, insist on seeing the old part, and check the warranty period. A trustworthy shop will diagnose for free and never charge if you decline the repair.'] },
    ],
  },
  {
    slug: 'how-to-recover-data-from-dead-hard-disk',
    image: 'hddOpen',
    title: 'How to Recover Data from a Dead Hard Disk or SSD',
    description: 'Hard drive clicking, not detected or SSD dead? Learn what you can safely try at home and when to stop and call a professional data recovery lab.',
    date: '2026-11-10',
    category: 'Data Recovery',
    readTime: '7 min',
    keywords: ['data recovery delhi', 'hard disk not detected', 'ssd data recovery'],
    sections: [
      { h: 'First: stop using the drive', p: ['Every minute a failing drive spins, the chance of recovering your data drops. If the drive is clicking, grinding or beeping, power it off immediately.'] },
      { h: 'Logical vs physical failure', p: ['Logical failures (deleted files, formatted drive, corrupted partition) can often be recovered with software. Physical failures (head crash, motor failure, burnt PCB, dead SSD controller) need a clean-room lab.'] },
      { h: 'What NOT to do', p: ['These common “hacks” destroy data permanently:'], list: ['Putting the drive in the freezer', 'Hitting or shaking the drive', 'Opening it outside a clean room', 'Running CHKDSK on a failing drive', 'Installing recovery software on the same drive'] },
      { h: 'When to call a professional', p: ['If the drive is not detected, makes noise, or the data is irreplaceable (business files, family photos), bring it to a lab. Good labs offer free evaluation and a “no data, no charge” policy.'] },
    ],
  },
  {
    slug: 'refurbished-vs-new-laptop',
    image: 'laptopDell',
    title: 'Refurbished Laptop vs Buying New: Which Is Smarter in 2026?',
    description: 'Is a refurbished business laptop better than a new budget laptop? We compare build quality, performance, warranty and value for students and professionals.',
    date: '2026-10-28',
    category: 'Buying Guides',
    readTime: '5 min',
    keywords: ['refurbished laptop delhi', 'second hand laptop', 'used laptop nehru place'],
    sections: [
      { h: 'The ₹20,000 dilemma', p: ['For ₹20,000 you can buy a new entry-level laptop with a plastic body and an i3 — or a refurbished Dell Latitude or ThinkPad that originally cost ₹80,000, with a metal chassis, better keyboard and an i5/i7.'] },
      { h: 'Why business laptops make great refurbished buys', p: ['Business lines like ThinkPad, Latitude and EliteBook are built for 5+ years of corporate use, have easily replaceable parts and pass military-grade durability tests.'] },
      { h: 'What to check before buying', p: [], list: ['Battery health above 80%', 'Grade (A+, A, B) and visible scratches', 'Genuine Windows licence', 'Warranty of at least 3–6 months', 'Upgradeable RAM and SSD'] },
    ],
  },
  {
    slug: 'gaming-pc-build-guide-india',
    image: 'gamingRgb',
    title: 'Gaming PC Build Guide for India: Best Builds at Every Budget',
    description: 'Planning a gaming PC in India? Our Delhi builders share the best CPU and GPU combos for ₹60K, ₹1 lakh and ₹2 lakh budgets.',
    date: '2026-10-15',
    category: 'PC Building',
    readTime: '8 min',
    keywords: ['gaming pc build delhi', 'custom pc india', 'gaming pc under 1 lakh'],
    sections: [
      { h: 'Laptop or desktop for gaming?', p: ['A gaming desktop gives you roughly 30–40% more performance for the same money as a gaming laptop, runs cooler and quieter, and can be upgraded part by part for years.'] },
      { h: 'Budget builds that make sense', p: [], list: ['₹60–70K: Ryzen 5 + RTX 4060 — 1080p high settings', '₹1–1.2 lakh: Ryzen 7 + RTX 4070 Super — 1440p and streaming', '₹2 lakh+: Ryzen 7 X3D + RTX 4080 Super — 4K ultra'] },
      { h: 'Don’t cheap out on the PSU', p: ['A no-name power supply can kill your entire build. Always choose an 80+ Bronze or Gold rated unit from a reputed brand.'] },
    ],
  },
  {
    slug: 'laptop-overheating-delhi-summer',
    image: 'laptopRedGlow',
    title: 'Laptop Overheating in Delhi Summers? 7 Fixes That Work',
    description: 'Delhi heat and dust make laptops overheat and slow down. Here are 7 practical fixes — and when you need a professional cleaning service.',
    date: '2026-09-30',
    category: 'Tips',
    readTime: '4 min',
    keywords: ['laptop overheating', 'laptop fan noise', 'laptop cleaning delhi'],
    sections: [
      { h: 'Why Delhi is tough on laptops', p: ['45°C summers, construction dust and pollution clog cooling fans faster than in most cities. Dried thermal paste then makes your CPU throttle.'] },
      { h: '7 fixes', p: [], list: ['Use the laptop on a hard, flat surface — never a bed', 'Get a cooling pad', 'Keep vents clear of dust', 'Set power mode to “Balanced”', 'Close heavy background apps', 'Update BIOS and drivers', 'Get a professional cleaning + thermal paste every 12–18 months'] },
    ],
  },
  {
    slug: 'sell-old-laptop-best-price',
    image: 'laptopWhite',
    title: 'How to Sell Your Old Laptop for the Best Price in Delhi',
    description: 'Want to sell your old or dead laptop? Learn how laptops are valued, how to wipe your data safely and how to get instant cash in Delhi.',
    date: '2026-09-12',
    category: 'Buying Guides',
    readTime: '4 min',
    keywords: ['sell old laptop delhi', 'sell used laptop', 'laptop buyback'],
    sections: [
      { h: 'What decides your laptop’s value', p: ['Brand, processor generation, RAM/SSD, screen condition, battery health and whether you still have the charger all affect the price. Even dead laptops have value for parts.'] },
      { h: 'Wipe your data properly', p: ['Back up your files, sign out of Microsoft/Apple accounts, and reset the laptop. We also offer certified data wiping for free when you sell to us.'] },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
