// ✏️ Edit these details to match the real shop — every page, the schema markup
// and the sitemap read from here.
export const site = {
  name: 'Global World',
  tagline: 'Laptop Repairing, Sale, Purchase & CCTV Cameras in Nehru Place, Delhi',
  url: 'https://www.globalworldnehruplace.in', // your live domain, no trailing slash
  phone: '+91 63937 69830',
  phoneHref: 'tel:+916393769830',
  whatsapp: '916393769830',
  email: 'support@globalworldnehruplace.in',
  address: {
    street: 'G-5, Sahyog Building, Nehru Place',
    locality: 'New Delhi',
    region: 'Delhi',
    postalCode: '110019',
    country: 'IN',
  },
  geo: { lat: 28.5494, lng: 77.2517 },
  hours: 'Mon–Sat: 10:00 AM – 8:00 PM, Sun: 11:00 AM – 5:00 PM',
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '20:00' },
    { days: ['Sunday'], opens: '11:00', closes: '17:00' },
  ],
  rating: { value: '4.8', count: '1240' },
  founded: '2012',
  // ✏️ Shown in the "Business facts" trust block (like IndiaMART factsheets).
  business: {
    gst: '07XXXXXXXXXXXZX', // your GSTIN
    legal: 'Proprietorship',
    nature: 'Retailer, Wholesaler & Service Provider',
    team: '15+ technicians',
  },
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },
  mapEmbed:
    'https://www.google.com/maps?q=Sahyog+Building,+Nehru+Place,+New+Delhi+110019&output=embed',
};

export const brands = ['HP', 'Dell', 'Lenovo', 'Apple MacBook', 'Asus', 'Acer', 'MSI', 'Samsung', 'Microsoft Surface', 'Toshiba'];

export const whatsappLink = (msg = 'Hi, I need help with my laptop.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
