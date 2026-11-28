export type Location = { slug: string; name: string; nearby: string[]; note: string };

// Local landing pages — strong for "laptop repair near <area>" searches.
export const locations: Location[] = [
  { slug: 'nehru-place', name: 'Nehru Place', nearby: ['Kalkaji', 'Greater Kailash', 'Okhla', 'Govindpuri'], note: 'Our main workshop is in Nehru Place, Delhi’s biggest IT market — walk in for same-day repairs.' },
  { slug: 'laxmi-nagar', name: 'Laxmi Nagar', nearby: ['Preet Vihar', 'Shakarpur', 'Mayur Vihar', 'Nirman Vihar'], note: 'Free pickup and drop across Laxmi Nagar — popular with students from coaching institutes.' },
  { slug: 'karol-bagh', name: 'Karol Bagh', nearby: ['Rajendra Place', 'Patel Nagar', 'Paharganj', 'Jhandewalan'], note: 'Doorstep laptop repair and pickup service across Karol Bagh and Central Delhi.' },
  { slug: 'dwarka', name: 'Dwarka', nearby: ['Janakpuri', 'Uttam Nagar', 'Palam', 'Dwarka Mor'], note: 'Pickup from all Dwarka sectors with repairs completed at our lab and delivered back.' },
  { slug: 'rohini', name: 'Rohini', nearby: ['Pitampura', 'Shalimar Bagh', 'Prashant Vihar', 'Netaji Subhash Place'], note: 'Fast pickup service in Rohini and North-West Delhi.' },
  { slug: 'saket', name: 'Saket', nearby: ['Malviya Nagar', 'Hauz Khas', 'Mehrauli', 'Vasant Kunj'], note: 'Just 20 minutes from our Nehru Place workshop — same-day turnaround.' },
  { slug: 'connaught-place', name: 'Connaught Place', nearby: ['Barakhamba', 'Mandi House', 'Gole Market', 'Janpath'], note: 'Onsite and pickup support for offices and professionals in CP.' },
  { slug: 'noida', name: 'Noida', nearby: ['Sector 18', 'Sector 62', 'Sector 15', 'Greater Noida West'], note: 'We serve Noida and NCR with free pickup on repairs above ₹1,500.' },
];

export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
