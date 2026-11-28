import { ImageResponse } from 'next/og';
import { site } from '@/lib/site';

export const alt = `${site.name} – Laptop Repair in Delhi`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#0c1424', color: '#fff' }}>
        <div style={{ fontSize: 36, color: '#8fb0ff', fontWeight: 700 }}>{site.name}</div>
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1, marginTop: 20 }}>Laptop Repair, Sale & Purchase in Nehru Place, Delhi</div>
        <div style={{ fontSize: 32, marginTop: 30, opacity: 0.9 }}>{`Repairs · Refurbished laptops · Gaming PCs · CCTV · ${site.phone}`}</div>
      </div>
    ),
    size
  );
}
