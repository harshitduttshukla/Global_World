import type { ImageKey } from './images';
import type { IconName } from '@/components/Icon';

export type Service = {
  slug: string;
  icon: IconName;
  image: ImageKey;
  title: string;
  short: string;
  price: string;
  time: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  problems: string[];
  process: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'laptop-screen-replacement',
    icon: 'monitor',
    image: 'laptopXps',
    title: 'Laptop Screen Replacement',
    short: 'Cracked, flickering or blank display replaced with genuine panels.',
    price: '₹2,499',
    time: '1–3 hours',
    metaTitle: 'Laptop Screen Replacement in Delhi | Same-Day',
    metaDescription:
      'Broken or flickering laptop screen? Same-day screen replacement in Delhi for HP, Dell, Lenovo, Asus, Acer & MacBook. Genuine panels, warranty, from ₹2,499.',
    intro:
      'A cracked or flickering screen doesn’t mean you need a new laptop. We stock HD, Full HD, IPS, touch and high-refresh panels for most models, so most screen replacements in Delhi are done the same day while you wait.',
    problems: ['Cracked or shattered display', 'Lines or dead pixels on screen', 'Flickering or dim backlight', 'Black screen but laptop powers on', 'Touchscreen not responding', 'Loose or broken hinges'],
    process: ['Free diagnosis to confirm panel vs cable vs GPU fault', 'Exact-match panel quoted before work starts', 'Replacement and hinge check', 'Colour, brightness and dead-pixel testing'],
    faqs: [
      { q: 'How much does laptop screen replacement cost in Delhi?', a: 'Standard HD/FHD panels start at ₹2,499. Touch, 4K, OLED and MacBook Retina displays cost more — we confirm the exact price after checking your model number.' },
      { q: 'Will I get a warranty?', a: 'Yes, every replaced screen comes with a 6-month warranty against dead pixels and panel defects.' },
    ],
  },
  {
    slug: 'laptop-battery-replacement',
    icon: 'battery',
    image: 'laptopBattery',
    title: 'Battery Replacement',
    short: 'Battery draining fast or swollen? Get a new high-capacity battery.',
    price: '₹1,799',
    time: '30–60 mins',
    metaTitle: 'Laptop Battery Replacement in Delhi | Genuine Batteries',
    metaDescription:
      'Laptop battery draining fast, not charging or swollen? Genuine and high-capacity battery replacement in Delhi for all brands. 30-minute fitting, 6-month warranty.',
    intro:
      'Laptop batteries wear out after 300–500 charge cycles. If yours lasts less than an hour, won’t charge past a certain percentage or has swollen, we replace it with a genuine or tested high-capacity cell pack.',
    problems: ['Battery drains in under an hour', 'Plugged in, not charging', 'Swollen battery lifting the touchpad', 'Laptop shuts down at 20–30%', 'Charging port or adapter faults'],
    process: ['Battery health and cycle count report', 'Check charging circuit and adapter', 'Fit genuine/compatible battery', 'Full charge-discharge calibration'],
    faqs: [
      { q: 'Is a swollen battery dangerous?', a: 'Yes. Stop using the laptop and bring it in — a swollen lithium battery can damage the trackpad and is a fire risk.' },
      { q: 'Do you have MacBook batteries?', a: 'Yes, we stock batteries for most MacBook Air and MacBook Pro models from 2015 onwards.' },
    ],
  },
  {
    slug: 'motherboard-repair',
    icon: 'cpu',
    image: 'motherboard',
    title: 'Motherboard Chip-Level Repair',
    short: 'Dead laptop? Chip-level repair instead of costly board replacement.',
    price: '₹2,999',
    time: '2–5 days',
    metaTitle: 'Laptop Motherboard Repair in Delhi | Chip-Level Experts',
    metaDescription:
      'Laptop not turning on? Chip-level motherboard repair in Delhi — power IC, GPU, BIOS and short-circuit fixes. Save up to 70% vs board replacement.',
    intro:
      'Most service centres replace the whole motherboard. Our chip-level technicians trace the exact faulty component — a power IC, MOSFET, capacitor or BIOS chip — and repair it, often for a fraction of the cost.',
    problems: ['Laptop completely dead, no power', 'Powers on but no display', 'Restarts or shuts down randomly', 'Short circuit after liquid spill', 'BIOS / firmware corruption', 'GPU or graphics chip failure'],
    process: ['Board-level diagnosis with thermal camera & multimeter', 'Faulty component identified and quoted', 'Micro-soldering / BGA reballing if required', '24-hour stress test before handover'],
    faqs: [
      { q: 'Is repairing cheaper than replacing the motherboard?', a: 'Usually yes — chip-level repair typically costs 30–60% of a new board, and you keep your original hardware.' },
      { q: 'Do you repair MacBook logic boards?', a: 'Yes, we repair MacBook logic boards including liquid-damaged and no-power cases.' },
    ],
  },
  {
    slug: 'water-damage-repair',
    icon: 'droplet',
    image: 'laptopCoffee',
    title: 'Liquid Damage Repair',
    short: 'Spilled tea, coffee or water? Fast ultrasonic cleaning and repair.',
    price: '₹1,999',
    time: '1–3 days',
    metaTitle: 'Laptop Water Damage Repair in Delhi | Spill Rescue',
    metaDescription:
      'Spilled water, tea or coffee on your laptop? Get emergency liquid damage repair in Delhi. Ultrasonic cleaning, corrosion removal and data rescue.',
    intro:
      'Liquid damage gets worse every hour as corrosion spreads. Switch the laptop off, don’t try charging it, and bring it in — we disassemble, ultrasonically clean the board and replace damaged parts.',
    problems: ['Tea, coffee, water or juice spill', 'Keyboard sticky or keys not working', 'Laptop won’t power on after spill', 'Corrosion on charging port', 'Display glitches after liquid exposure'],
    process: ['Immediate disassembly and drying', 'Ultrasonic board cleaning', 'Corroded component replacement', 'Data backup before any risky repair'],
    faqs: [
      { q: 'What should I do right after spilling on my laptop?', a: 'Turn it off immediately, unplug the charger, remove the battery if possible, turn it upside down and bring it in. Do NOT use a hair dryer or rice.' },
    ],
  },
  {
    slug: 'keyboard-replacement',
    icon: 'keyboard',
    image: 'laptopKeysGlow',
    title: 'Keyboard & Touchpad Repair',
    short: 'Keys not working, typing wrong letters or broken touchpad.',
    price: '₹1,299',
    time: '1–2 hours',
    metaTitle: 'Laptop Keyboard Replacement in Delhi | All Brands',
    metaDescription:
      'Laptop keys not working or typing wrong? Keyboard and touchpad replacement in Delhi for HP, Dell, Lenovo, Asus, Acer and MacBook. Backlit keyboards available.',
    intro:
      'We replace normal and backlit keyboards, single keys, and touchpads for all major laptop brands — including riveted keyboards on HP and Lenovo models that most shops avoid.',
    problems: ['Some keys not working', 'Auto-typing / ghost keys', 'Backlight not working', 'Touchpad not clicking or responding', 'Missing or broken keycaps'],
    process: ['Keyboard matrix test', 'Original or OEM-grade replacement', 'Backlight and function key test'],
    faqs: [{ q: 'Can you replace a single key?', a: 'Yes, if the key mechanism is available for your model, single keys can be replaced for a small fee.' }],
  },
  {
    slug: 'ssd-ram-upgrade',
    icon: 'zap',
    image: 'cpuSocket',
    title: 'SSD & RAM Upgrade',
    short: 'Make your old laptop 5x faster with an SSD and extra RAM.',
    price: '₹2,199',
    time: '1 hour',
    metaTitle: 'Laptop SSD & RAM Upgrade in Delhi | Speed Up Old Laptop',
    metaDescription:
      'Slow laptop? Upgrade to SSD and more RAM in Delhi with free data transfer. Make your laptop up to 5x faster. NVMe & SATA SSDs from ₹2,199.',
    intro:
      'An SSD upgrade is the single best thing you can do for a slow laptop. Boot times drop from minutes to seconds. We clone your existing Windows, files and apps onto the new drive so nothing is lost.',
    problems: ['Laptop takes minutes to boot', 'Hangs when opening Chrome or Office', '100% disk usage in Task Manager', 'Not enough RAM for work or study'],
    process: ['Check upgrade compatibility', 'Install SSD (SATA / NVMe) and RAM', 'Clone old drive with all data', 'Performance benchmark before vs after'],
    faqs: [{ q: 'Will I lose my data?', a: 'No — data migration to the new SSD is included free with every upgrade.' }],
  },
  {
    slug: 'software-os-installation',
    icon: 'disc',
    image: 'laptopCode',
    title: 'Windows, macOS & Virus Removal',
    short: 'OS installation, driver setup, virus removal and tune-ups.',
    price: '₹599',
    time: '1–2 hours',
    metaTitle: 'Windows Installation & Virus Removal in Delhi',
    metaDescription:
      'Windows 11 installation, macOS reinstall, driver setup, virus & malware removal and laptop tune-up in Delhi. Quick service from ₹599.',
    intro:
      'From a fresh Windows 11 install to removing stubborn malware, we fix software problems quickly and set your laptop up with the drivers and apps you need.',
    problems: ['Blue screen (BSOD) errors', 'Virus, pop-ups or ransomware', 'Windows stuck on boot / update loop', 'Forgotten password', 'Missing drivers, Wi-Fi or sound not working'],
    process: ['Back up your files', 'Clean OS install or repair', 'Drivers, updates and essential software', 'Security setup'],
    faqs: [{ q: 'Do you install licensed software?', a: 'We install genuine Windows and Office using your licence key, or can help you purchase one.' }],
  },
  {
    slug: 'laptop-overheating-repair',
    icon: 'thermo',
    image: 'laptopRedGlow',
    title: 'Overheating & Fan Repair',
    short: 'Deep cleaning, thermal paste and fan replacement.',
    price: '₹899',
    time: '1–2 hours',
    metaTitle: 'Laptop Overheating & Fan Repair in Delhi',
    metaDescription:
      'Laptop overheating, loud fan or shutting down while gaming? Deep cleaning, thermal paste replacement and fan repair in Delhi from ₹899.',
    intro:
      'Delhi’s dust and summer heat are hard on laptops. A clogged fan and dried thermal paste cause slowdowns, loud noise and sudden shutdowns. Our deep service brings temperatures back to normal.',
    problems: ['Laptop very hot to touch', 'Loud or grinding fan noise', 'Shuts down while gaming or rendering', 'Performance throttling'],
    process: ['Temperature test under load', 'Complete dust cleaning', 'Premium thermal paste / pads', 'Fan replacement if needed'],
    faqs: [{ q: 'How often should I service my laptop?', a: 'In Delhi, a cleaning and thermal paste service every 12–18 months is recommended.' }],
  },
  {
    slug: 'cctv-camera-installation',
    icon: 'video',
    image: 'cctv',
    title: 'CCTV Camera Sales & Installation',
    short: 'HD / IP CCTV cameras for shops, offices and homes, installed and configured on your phone.',
    price: '₹6,999',
    time: 'Same / next day',
    metaTitle: 'CCTV Camera Installation in Delhi | Shops & Homes',
    metaDescription:
      'CCTV camera sales and installation in Delhi. CP Plus, Hikvision and Dahua HD and IP cameras, DVR/NVR setup and mobile viewing, with AMC. Packages from ₹6,999.',
    intro:
      'We supply and install complete CCTV systems for shops, offices, warehouses and homes across Delhi NCR. That covers cameras, DVR/NVR, hard disk, cabling and live viewing on your mobile, all with warranty and after-sales support.',
    problems: ['New CCTV system for shop, office or home', 'Wi-Fi / IP camera setup', 'Mobile app live view not working', 'DVR/NVR not recording or hard disk full', 'Camera blurry, no night vision or offline', 'Upgrading old analog cameras to HD'],
    process: ['Free site survey to plan camera positions', 'Quote with brand options (CP Plus, Hikvision, Dahua)', 'Neat installation, cabling and DVR/NVR setup', 'Mobile app configuration and handover training'],
    faqs: [
      { q: 'How much does a CCTV installation cost in Delhi?', a: 'A 2-camera HD kit with DVR, hard disk and installation starts at about ₹6,999. A 4-camera setup typically costs ₹12,000–₹18,000 depending on brand, resolution and cabling.' },
      { q: 'Can I watch the cameras on my phone?', a: 'Yes. We set up live view and playback on your Android or iPhone and show you how to use it.' },
      { q: 'Do you repair existing CCTV systems?', a: 'Yes, we repair and service CCTV systems of all brands, including DVR, power supply and cabling faults, and offer annual maintenance.' },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
