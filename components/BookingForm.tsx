'use client';
import { useState } from 'react';
import { whatsappLink } from '@/lib/site';

export default function BookingForm() {
  const [f, setF] = useState({ name: '', phone: '', service: 'Laptop Repair', device: '', issue: '', area: '' });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `New booking request\nName: ${f.name}\nPhone: ${f.phone}\nService: ${f.service}\nDevice: ${f.device}\nArea: ${f.area}\nIssue: ${f.issue}`;
    window.open(whatsappLink(msg), '_blank', 'noopener');
  };

  return (
    <form className="form" onSubmit={submit}>
      <div className="row">
        <label>Your name<input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
        <label>Phone number<input required type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" pattern="[0-9+ ]{10,14}" /></label>
      </div>
      <label>Service
        <select value={f.service} onChange={set('service')}>
          <option>Laptop Repair</option><option>Data Recovery</option><option>Buy Refurbished Laptop</option><option>New Gaming / Desktop PC</option><option>Sell Old Laptop</option><option>CCTV Installation</option>
        </select>
      </label>
      <div className="row">
        <label>Device model<input value={f.device} onChange={set('device')} placeholder="e.g. HP Pavilion 15" /></label>
        <label>Your area<input value={f.area} onChange={set('area')} placeholder="e.g. Kalkaji" /></label>
      </div>
      <label>Describe the problem<textarea rows={4} value={f.issue} onChange={set('issue')} /></label>
      <button className="btn btn-lg" type="submit">Send request on WhatsApp</button>
      <p className="muted small">This opens WhatsApp with your details filled in. Nothing is stored on this website.</p>
    </form>
  );
}
