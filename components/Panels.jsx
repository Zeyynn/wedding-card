'use client';
import { useEffect, useState } from 'react';
import { config as c } from '../config';
import { Sprig } from './Svg';

const when = new Date(c.date);
const KL = 'Asia/Kuala_Lumpur';
const f = (opts) => new Intl.DateTimeFormat('ms-MY', { timeZone: KL, ...opts }).format(when);
export const dateInfo = {
  hari: f({ weekday: 'long' }),
  tarikh: f({ day: 'numeric' }),
  bulanTahun: f({ month: 'long', year: 'numeric' }),
  jam: f({ hour: 'numeric', minute: '2-digit', hour12: true }),
};

function Countdown() {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, Math.floor((when.getTime() - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const s = left ?? 0;
  const v = left === null ? ['--', '--', '--', '--'] : [
    Math.floor(s / 86400),
    String(Math.floor((s % 86400) / 3600)).padStart(2, '0'),
    String(Math.floor((s % 3600) / 60)).padStart(2, '0'),
    String(s % 60).padStart(2, '0'),
  ];
  return (
    <div className="count">
      {['hari', 'jam', 'minit', 'saat'].map((u, i) => (
        <div key={u}><b>{v[i]}</b><span>{u}</span></div>
      ))}
    </div>
  );
}

function saveIcs() {
  const z = (d) => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT',
    `DTSTART:${z(c.date)}`, `DTEND:${z(c.endTime)}`,
    `SUMMARY:Walimatul Urus ${c.couple.bride} & ${c.couple.groom}`,
    `LOCATION:${c.venue.name}\\, ${c.venue.address}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'walimatul-urus.ics';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function Tarikh() {
  return (
    <>
      <div className="p-date">
        <div className="p-hari">{dateInfo.hari}</div>
        <div className="p-tarikh">{dateInfo.tarikh}</div>
        <div className="p-bulan">{dateInfo.bulanTahun}</div>
        <div className="p-masa">{dateInfo.jam} hingga 4.00 petang</div>
        <div className="p-hijri">{c.hijri}</div>
      </div>
      <Countdown />
      <button className="btn" onClick={saveIcs}>Simpan dalam kalendar</button>
    </>
  );
}

function Lokasi() {
  return (
    <>
      <div className="p-venue">{c.venue.name}</div>
      <p className="p-addr">{c.venue.address}</p>
      <div className="btns">
        <a className="btn" href={c.venue.maps} target="_blank" rel="noopener noreferrer">Google Maps</a>
        <a className="btn alt" href={c.venue.waze} target="_blank" rel="noopener noreferrer">Waze</a>
      </div>
    </>
  );
}

function AturCara() {
  return (
    <>
      <ol className="program">
        {c.program.map(([t, d]) => (<li key={t}><time>{t}</time><span>{d}</span></li>))}
      </ol>
      <p className="p-note"><b>Pakaian:</b> {c.dress}</p>
    </>
  );
}

function Galeri() {
  return (
    <>
      <div className="gallery">
        {[1, 2, 3, 4, 5, 6].map((n) => (<figure key={n}><Sprig /><figcaption>Foto {n}</figcaption></figure>))}
      </div>
      <p className="p-note">Gambar contoh. Gambar sebenar akan ditambah.</p>
    </>
  );
}

function Ucapan() {
  const [list, setList] = useState(c.wishes);
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const submit = (e) => {
    e.preventDefault();
    setList([[name.trim(), msg.trim()], ...list]);
    setName(''); setMsg('');
  };
  return (
    <>
      <ul className="wishes">
        {list.map(([n, m], i) => (<li key={`${n}-${i}`}><q>{m}</q><cite>{n}</cite></li>))}
      </ul>
      <form className="wish-form" onSubmit={submit}>
        <label htmlFor="w-name">Nama
          <input id="w-name" maxLength={30} required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label htmlFor="w-msg">Ucapan
          <textarea id="w-msg" rows={3} maxLength={200} required value={msg} onChange={(e) => setMsg(e.target.value)} />
        </label>
        <button className="btn" type="submit">Hantar ucapan</button>
      </form>
      <p className="p-note">Draf. Ucapan belum disimpan dan hilang bila muat semula.</p>
    </>
  );
}

function Hadiah() {
  const [msg, setMsg] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(c.gift.account); setMsg('No. akaun disalin.'); }
    catch { setMsg('Salin manual: ' + c.gift.account); }
  };
  return (
    <>
      <p className="p-note c">Kehadiran dan doa anda sudah cukup bermakna. Jika ingin menghulur, boleh melalui:</p>
      <div className="p-bank">{c.gift.bank}</div>
      <div className="p-acc">{c.gift.account}</div>
      <div className="p-accname">{c.gift.name}</div>
      <button className="btn alt" onClick={copy}>Salin no. akaun</button>
      <p className="p-note c" role="status">{msg}</p>
    </>
  );
}

function Rsvp() {
  return (
    <>
      <p className="p-note c">Mohon maklumkan kehadiran sebelum <b>{c.rsvpDeadline}</b>.</p>
      <div className="soon">Borang RSVP akan dibuka tidak lama lagi.</div>
    </>
  );
}

export const panels = {
  tarikh: { title: 'Tarikh & Masa', View: Tarikh },
  lokasi: { title: 'Lokasi', View: Lokasi },
  aturcara: { title: 'Atur Cara', View: AturCara },
  galeri: { title: 'Galeri', View: Galeri },
  ucapan: { title: 'Ucapan', View: Ucapan },
  hadiah: { title: 'Hadiah', View: Hadiah },
  rsvp: { title: 'RSVP', View: Rsvp },
};
