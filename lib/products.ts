// ✏️ Refurbished / used stock. Add, remove or edit items here — shop pages,
// category pages, schema markup and the sitemap all update automatically.
import type { ImageKey } from './images';

export type ProductType = 'laptop' | 'desktop' | 'workstation' | 'monitor';

export type Product = {
  id: string;
  name: string;
  brand: 'HP' | 'Dell' | 'Lenovo' | 'Apple' | 'Asus' | 'Acer';
  type: ProductType;
  specs: string[];
  grade: 'A+' | 'A' | 'B';
  price: number;
  mrp: number;
  warranty: string;
  battery?: string;
  inStock: boolean;
  image: ImageKey;
};

export const products: Product[] = [
  // Laptops
  { id: 'dell-latitude-5490', name: 'Dell Latitude 5490', brand: 'Dell', type: 'laptop', specs: ['Intel Core i5 8th Gen', '8 GB RAM · 256 GB SSD', '14" FHD', 'Windows 11 Pro'], grade: 'A', price: 15999, mrp: 30000, warranty: '6 months', battery: '85%+', inStock: true, image: 'laptopDell' },
  { id: 'dell-latitude-7420', name: 'Dell Latitude 7420', brand: 'Dell', type: 'laptop', specs: ['Intel Core i7 11th Gen', '16 GB RAM · 512 GB SSD', '14" FHD', 'Windows 11 Pro'], grade: 'A+', price: 32999, mrp: 85000, warranty: '6 months', battery: '90%+', inStock: true, image: 'laptopXps' },
  { id: 'dell-inspiron-3511', name: 'Dell Inspiron 15 3511', brand: 'Dell', type: 'laptop', specs: ['Intel Core i3 11th Gen', '8 GB RAM · 256 GB SSD', '15.6" FHD', 'Windows 11 Home'], grade: 'B', price: 18999, mrp: 36000, warranty: '3 months', battery: '80%+', inStock: true, image: 'laptopDell' },
  { id: 'hp-elitebook-840-g5', name: 'HP EliteBook 840 G5', brand: 'HP', type: 'laptop', specs: ['Intel Core i5 8th Gen', '8 GB RAM · 256 GB SSD', '14" FHD', 'Windows 11 Pro'], grade: 'A', price: 16999, mrp: 32000, warranty: '6 months', battery: '85%+', inStock: true, image: 'laptopGrey' },
  { id: 'hp-elitebook-840-g6', name: 'HP EliteBook 840 G6', brand: 'HP', type: 'laptop', specs: ['Intel Core i7 8th Gen', '16 GB RAM · 512 GB SSD', '14" FHD', 'Windows 11 Pro'], grade: 'A', price: 24999, mrp: 45000, warranty: '6 months', battery: '85%+', inStock: true, image: 'laptopWhite' },
  { id: 'hp-probook-440-g8', name: 'HP ProBook 440 G8', brand: 'HP', type: 'laptop', specs: ['Intel Core i5 11th Gen', '8 GB RAM · 512 GB SSD', '14" FHD', 'Windows 11 Pro'], grade: 'A+', price: 24999, mrp: 55000, warranty: '6 months', battery: '90%+', inStock: true, image: 'laptopGrey' },
  { id: 'lenovo-thinkpad-t480', name: 'Lenovo ThinkPad T480', brand: 'Lenovo', type: 'laptop', specs: ['Intel Core i5 8th Gen', '8 GB RAM · 256 GB SSD', '14" FHD', 'Windows 11 Pro'], grade: 'A', price: 16499, mrp: 30000, warranty: '6 months', battery: '85%+', inStock: true, image: 'laptopDark' },
  { id: 'lenovo-thinkpad-t490', name: 'Lenovo ThinkPad T490', brand: 'Lenovo', type: 'laptop', specs: ['Intel Core i7 8th Gen', '16 GB RAM · 512 GB SSD', '14" FHD', 'Windows 11 Pro'], grade: 'A', price: 21999, mrp: 42000, warranty: '6 months', battery: '85%+', inStock: true, image: 'laptopDarkBlue' },
  { id: 'lenovo-thinkpad-x1-carbon-g7', name: 'Lenovo ThinkPad X1 Carbon G7', brand: 'Lenovo', type: 'laptop', specs: ['Intel Core i7 10th Gen', '16 GB RAM · 512 GB SSD', '14" FHD', 'Windows 11 Pro'], grade: 'A', price: 34999, mrp: 65000, warranty: '6 months', battery: '85%+', inStock: false, image: 'laptopDark' },
  { id: 'macbook-air-m1', name: 'Apple MacBook Air M1 (2020)', brand: 'Apple', type: 'laptop', specs: ['Apple M1 chip', '8 GB RAM · 256 GB SSD', '13.3" Retina', 'macOS'], grade: 'A+', price: 47999, mrp: 79900, warranty: '6 months', battery: '90%+', inStock: true, image: 'macbookAir' },
  { id: 'macbook-pro-13-2019', name: 'Apple MacBook Pro 13" (2019)', brand: 'Apple', type: 'laptop', specs: ['Intel Core i5 8th Gen', '8 GB RAM · 256 GB SSD', '13.3" Retina + Touch Bar', 'macOS'], grade: 'A', price: 39999, mrp: 122900, warranty: '6 months', battery: '85%+', inStock: true, image: 'macbookPro' },
  { id: 'macbook-pro-14-m1-pro', name: 'Apple MacBook Pro 14" M1 Pro', brand: 'Apple', type: 'laptop', specs: ['Apple M1 Pro chip', '16 GB RAM · 512 GB SSD', '14.2" Liquid Retina XDR', 'macOS'], grade: 'A+', price: 99999, mrp: 194900, warranty: '6 months', battery: '90%+', inStock: true, image: 'macbookPro14' },
  // Desktops
  { id: 'dell-optiplex-7070-sff', name: 'Dell OptiPlex 7070 SFF', brand: 'Dell', type: 'desktop', specs: ['Intel Core i5 9th Gen', '8 GB RAM · 256 GB SSD', 'Small form factor', 'Windows 11 Pro'], grade: 'A', price: 13999, mrp: 45000, warranty: '1 year', inStock: true, image: 'desktopSetup' },
  { id: 'hp-elitedesk-800-g4-mini', name: 'HP EliteDesk 800 G4 Mini', brand: 'HP', type: 'desktop', specs: ['Intel Core i5 8th Gen', '8 GB RAM · 256 GB SSD', 'Tiny / mini PC', 'Windows 11 Pro'], grade: 'A+', price: 12499, mrp: 40000, warranty: '1 year', inStock: true, image: 'desktopSetup' },
  { id: 'lenovo-thinkcentre-m720s', name: 'Lenovo ThinkCentre M720s', brand: 'Lenovo', type: 'desktop', specs: ['Intel Core i3 8th Gen', '8 GB RAM · 256 GB SSD', 'SFF desktop', 'Windows 11 Pro'], grade: 'A', price: 9999, mrp: 32000, warranty: '1 year', inStock: true, image: 'desktopSetup' },
  { id: 'dell-optiplex-3050-sff', name: 'Dell OptiPlex 3050 SFF', brand: 'Dell', type: 'desktop', specs: ['Intel Core i5 7th Gen', '8 GB RAM · 500 GB HDD', 'SFF desktop', 'Windows 10 Pro'], grade: 'B', price: 8499, mrp: 30000, warranty: '6 months', inStock: true, image: 'desktopSetup' },
  // Workstations
  { id: 'hp-z240-workstation', name: 'HP Z240 Tower Workstation', brand: 'HP', type: 'workstation', specs: ['Intel Xeon E3-1245 v5', '16 GB ECC RAM · 512 GB SSD', 'Quadro K620 2GB', 'Windows 11 Pro'], grade: 'A', price: 19999, mrp: 90000, warranty: '1 year', inStock: true, image: 'workstation' },
  { id: 'dell-precision-3630', name: 'Dell Precision 3630 Tower', brand: 'Dell', type: 'workstation', specs: ['Intel Core i7 9th Gen', '32 GB RAM · 1 TB SSD', 'Quadro P2000 5GB', 'Windows 11 Pro'], grade: 'A', price: 39999, mrp: 150000, warranty: '1 year', inStock: true, image: 'workstation' },
  // Monitors
  { id: 'dell-p2419h', name: 'Dell P2419H 24" IPS Monitor', brand: 'Dell', type: 'monitor', specs: ['24" Full HD IPS', 'HDMI · DP · VGA', 'Height adjustable stand'], grade: 'A', price: 6499, mrp: 16000, warranty: '6 months', inStock: true, image: 'monitor' },
  { id: 'hp-e22-g4', name: 'HP E22 G4 22" Monitor', brand: 'HP', type: 'monitor', specs: ['21.5" Full HD IPS', 'HDMI · DP · VGA', 'Tilt / swivel stand'], grade: 'A', price: 4999, mrp: 13000, warranty: '6 months', inStock: true, image: 'monitor' },
];

export type Category = {
  slug: string;
  name: string;
  image: ImageKey;
  h1: string;
  metaTitle: string;
  description: string;
  match: (p: Product) => boolean;
};

export const categories: Category[] = [
  { slug: 'refurbished-laptops', name: 'Refurbished Laptops', image: 'laptopDark', h1: 'Refurbished Laptops in Delhi', metaTitle: 'Refurbished Laptops in Nehru Place, Delhi with Warranty', description: 'Certified refurbished and second-hand laptops in Delhi — Dell, HP, Lenovo ThinkPad and MacBook at up to 60% off with warranty and graded condition.', match: (p) => p.type === 'laptop' },
  { slug: 'hp-laptops', name: 'HP Laptops', image: 'laptopGrey', h1: 'Refurbished HP Laptops in Delhi', metaTitle: 'Refurbished HP Laptops in Delhi – EliteBook & ProBook', description: 'Buy refurbished HP EliteBook and ProBook laptops in Delhi. Tested, graded, with battery health report and up to 6 months warranty.', match: (p) => p.type === 'laptop' && p.brand === 'HP' },
  { slug: 'dell-laptops', name: 'Dell Laptops', image: 'laptopDell', h1: 'Refurbished Dell Laptops in Delhi', metaTitle: 'Refurbished Dell Laptops in Delhi – Latitude & Inspiron', description: 'Refurbished Dell Latitude and Inspiron laptops in Delhi at the best price. i5/i7, SSD, warranty and free delivery in Delhi NCR.', match: (p) => p.type === 'laptop' && p.brand === 'Dell' },
  { slug: 'lenovo-thinkpad', name: 'Lenovo ThinkPad', image: 'laptopDarkBlue', h1: 'Refurbished Lenovo ThinkPad Laptops in Delhi', metaTitle: 'Refurbished Lenovo ThinkPad in Delhi – T480, T490, X1 Carbon', description: 'Durable refurbished Lenovo ThinkPad laptops in Delhi — T-series and X1 Carbon. Business-grade build, warranty and battery report.', match: (p) => p.type === 'laptop' && p.brand === 'Lenovo' },
  { slug: 'apple-macbook', name: 'Apple MacBook', image: 'macbookAir', h1: 'Refurbished MacBook Air & MacBook Pro in Delhi', metaTitle: 'Refurbished MacBook in Delhi – MacBook Air M1 & Pro', description: 'Refurbished Apple MacBook Air and MacBook Pro in Delhi, including M1 models. Battery health checked, iCloud-free, with warranty.', match: (p) => p.brand === 'Apple' },
  { slug: 'refurbished-desktops', name: 'Refurbished Desktops', image: 'desktopSetup', h1: 'Refurbished Desktop Computers in Delhi', metaTitle: 'Refurbished Desktop PCs in Delhi – OptiPlex & EliteDesk', description: 'Refurbished desktop CPUs in Delhi — Dell OptiPlex, HP EliteDesk, Lenovo ThinkCentre. Ideal for offices, schools and home, with 1-year warranty.', match: (p) => p.type === 'desktop' },
  { slug: 'workstations', name: 'Workstations', image: 'workstation', h1: 'Refurbished Workstations in Delhi', metaTitle: 'Refurbished Workstations in Delhi – HP Z & Dell Precision', description: 'Refurbished HP Z and Dell Precision workstations in Delhi for CAD, rendering and video editing. Xeon / Core i7, Quadro GPUs, 1-year warranty.', match: (p) => p.type === 'workstation' },
  { slug: 'monitors', name: 'Monitors', image: 'monitor', h1: 'Refurbished Monitors in Delhi', metaTitle: 'Refurbished LED Monitors in Delhi – Dell, HP', description: 'Refurbished Dell and HP IPS monitors in Nehru Place, Delhi from ₹4,999. Grade A panels, tested for dead pixels, with warranty and GST invoice.', match: (p) => p.type === 'monitor' },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
