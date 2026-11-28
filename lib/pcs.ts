import type { ImageKey } from './images';

export type PcBuild = {
  id: string;
  name: string;
  category: 'Gaming' | 'Office & Home' | 'Workstation';
  tagline: string;
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  psu: string;
  price: number;
  bestFor: string[];
  fps?: string;
  image: ImageKey;
};

// ✏️ Brand-new desktop PCs and gaming builds. Update prices as parts change.
export const pcBuilds: PcBuild[] = [
  { id: 'starter-office-pc', name: 'Starter Office PC', category: 'Office & Home', tagline: 'Fast, silent everyday desktop', cpu: 'Intel Core i3-14100', gpu: 'Intel UHD 730 (integrated)', ram: '8 GB DDR4', storage: '512 GB NVMe SSD', psu: '450W', price: 26999, bestFor: ['Office work', 'Online classes', 'Billing / Tally'], image: 'desktopSetup' },
  { id: 'pro-office-pc', name: 'Pro Office PC', category: 'Office & Home', tagline: 'Multitasking powerhouse for business', cpu: 'Intel Core i5-14400', gpu: 'Intel UHD 730 (integrated)', ram: '16 GB DDR4', storage: '1 TB NVMe SSD', psu: '500W', price: 41999, bestFor: ['Heavy Excel', 'Multiple monitors', 'Light photo editing'], image: 'officeDesk' },
  { id: 'esports-gaming-pc', name: 'eSports Gaming PC', category: 'Gaming', tagline: 'High-FPS 1080p competitive gaming', cpu: 'AMD Ryzen 5 7500F', gpu: 'NVIDIA RTX 4060 8GB', ram: '16 GB DDR5', storage: '1 TB NVMe SSD', psu: '650W 80+ Bronze', price: 64999, bestFor: ['Valorant', 'BGMI emulator', 'CS2', 'GTA V'], fps: '200+ FPS in Valorant @1080p', image: 'gamingSetup' },
  { id: 'streamer-gaming-pc', name: 'Streamer Gaming PC', category: 'Gaming', tagline: '1440p gaming + streaming on one rig', cpu: 'AMD Ryzen 7 7700', gpu: 'NVIDIA RTX 4070 Super 12GB', ram: '32 GB DDR5', storage: '1 TB Gen4 NVMe SSD', psu: '750W 80+ Gold', price: 119999, bestFor: ['AAA games @1440p', 'OBS streaming', 'YouTube editing'], fps: '100+ FPS in Cyberpunk 2077 @1440p (DLSS)', image: 'gamingDark' },
  { id: 'ultimate-gaming-pc', name: 'Ultimate 4K Gaming PC', category: 'Gaming', tagline: 'No-compromise 4K ultra settings', cpu: 'AMD Ryzen 7 9800X3D', gpu: 'NVIDIA RTX 4080 Super 16GB', ram: '32 GB DDR5 6000MHz', storage: '2 TB Gen4 NVMe SSD', psu: '850W 80+ Gold', price: 229999, bestFor: ['4K gaming', 'Ray tracing', 'VR'], fps: '4K 60+ FPS ultra in latest titles', image: 'gamingWatercool' },
  { id: 'creator-workstation', name: 'Creator Workstation', category: 'Workstation', tagline: 'Video editing, 3D & AI workloads', cpu: 'Intel Core i9-14900K', gpu: 'NVIDIA RTX 4070 Ti Super 16GB', ram: '64 GB DDR5', storage: '2 TB NVMe + 4 TB HDD', psu: '1000W 80+ Gold', price: 199999, bestFor: ['Premiere Pro / DaVinci', 'Blender / 3ds Max', 'AutoCAD', 'Local AI models'], image: 'workstation' },
];
