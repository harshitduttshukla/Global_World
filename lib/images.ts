// Central image registry: one place for every photo's path, size and alt text.
// Photos are from Unsplash (free commercial licence). ✏️ Replace with real photos
// of your own shop, team and stock whenever you can; they rank better and build trust.
export type Img = { src: string; alt: string; w: number; h: number };

const img = (name: string, alt: string, w = 1200, h = 800): Img => ({ src: `/images/${name}.jpg`, alt, w, h });

export const images = {
  repairHands: img('repair-hands', 'Technician repairing a laptop circuit board with a precision screwdriver at the Global World workshop in Nehru Place', 1800, 1200),
  motherboard: img('motherboard', 'Close-up of a laptop motherboard with chips and components for chip-level repair'),
  cpuSocket: img('cpu-socket', 'Processor seated in a motherboard socket during an upgrade'),
  circuit: img('circuit', 'Printed circuit board with microchips used in laptop repair'),
  hddOpen: img('hdd-open', 'Opened hard disk drive showing the platter and read/write head for data recovery', 1400, 933),
  hddPlatter: img('hdd-platter', 'Hard disk drive with exposed controller board ready for data recovery', 1200, 900),
  dataLock: img('data-lock', 'Padlock on a laptop keyboard representing secure and confidential data handling'),
  laptopDell: img('laptop-dell', 'Refurbished Dell business laptop on a clean white desk'),
  laptopXps: img('laptop-xps', 'Slim Windows laptop with display on, placed on a desk', 1200, 675),
  laptopGrey: img('laptop-grey', 'Grey Windows laptop on a table beside a notebook and coffee'),
  laptopDark: img('laptop-dark', 'Black business laptop on a wooden desk in a home office'),
  laptopDarkBlue: img('laptop-dark-blue', 'Black laptop on a desk in soft blue light'),
  laptopWhite: img('laptop-white', 'Used silver laptop photographed on a white background'),
  laptopCoffee: img('laptop-coffee', 'Laptop on a wooden table next to a cup of coffee, a common cause of liquid damage', 1200, 747),
  laptopKeysGlow: img('laptop-keys-glow', 'Laptop keyboard close-up lit by display glow', 1200, 1500),
  laptopRedGlow: img('laptop-red-glow', 'Laptop running hot with a red backlit display in a dark room', 1200, 900),
  laptopCode: img('laptop-code', 'Laptop showing code on screen after a fresh Windows installation', 1200, 799),
  laptopBattery: img('laptop-battery', 'Half-open laptop in the dark, representing battery and power issues', 1200, 850),
  macbookAir: img('macbook-air', 'Refurbished Apple MacBook Air in silver'),
  macbookPro: img('macbook-pro', 'Apple MacBook Pro on a wooden desk'),
  macbookPro14: img('macbook-pro-14', 'Apple MacBook Pro 14-inch on an outdoor table', 1200, 733),
  desktopSetup: img('desktop-setup', 'Office desktop computer with monitor, keyboard and speakers', 1200, 675),
  workstation: img('workstation', 'Multi-monitor workstation setup for design and video editing'),
  monitor: img('monitor', 'Full HD desktop monitor on a desk'),
  gamingRgb: img('gaming-rgb', 'Custom gaming PC with RGB fans in a tempered glass cabinet', 1200, 1800),
  gamingWatercool: img('gaming-watercool', 'Water-cooled custom gaming PC build with RGB lighting', 1200, 1600),
  gamingSetup: img('gaming-setup', 'Gaming desktop PC with monitor and RGB keyboard', 1600, 1103),
  gamingDark: img('gaming-dark', 'Gaming PC setup with an ultrawide monitor in a dark room'),
  gpu: img('gpu', 'NVIDIA GeForce RTX graphics cards for custom gaming PC builds'),
  office: img('office', 'Modern office with employees working on laptops and desktops', 1600, 1200),
  officeDesk: img('office-desk', 'Office staff working on desktop computers supplied in bulk'),
  cctv: img('cctv', 'Wi-Fi CCTV security camera installed on a wall'),
  cctvPole: img('cctv-pole', 'Outdoor CCTV surveillance cameras mounted on a pole'),
} as const;

export type ImageKey = keyof typeof images;
