'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { config as c } from '../config';
import { Band, Icon, Sprig } from './Svg';
import { panels, dateInfo } from './Panels';

const tiles = [
  ['tarikh', 'i-date', 'Tarikh & Masa'],
  ['lokasi', 'i-pin', 'Lokasi'],
  ['aturcara', 'i-list', 'Atur Cara'],
  ['galeri', 'i-photo', 'Galeri'],
  ['ucapan', 'i-chat', 'Ucapan'],
  ['hadiah', 'i-gift', 'Hadiah'],
];

export default function Card({ guest }) {
  const root = useRef(null);
  const ctx = useRef(null);
  const audio = useRef(null);
  const closeBtn = useRef(null);
  const [envOpened, setEnvOpened] = useState(false);
  const [envGone, setEnvGone] = useState(false);
  const [bookOpened, setBookOpened] = useState(false);
  const [panel, setPanel] = useState(null); // open panel key
  const [shown, setShown] = useState(null); // last panel, kept so content stays during slide-out
  const [playing, setPlaying] = useState(false);

  const { bride, groom } = c.couple;
  const { hari, tarikh, bulanTahun } = dateInfo;

  // Intro animations
  useEffect(() => {
    ctx.current = gsap.context(() => {
      gsap.from('.envelope', { y: 50, opacity: 0, rotate: -4, duration: 1, ease: 'power3.out' });
      gsap.to('.hint', { opacity: 0.45, repeat: -1, yoyo: true, duration: 1.2, ease: 'sine.inOut' });
      gsap.to('.seal', { scale: 1.08, repeat: -1, yoyo: true, duration: 0.9, ease: 'sine.inOut' });
    }, root);
    return () => ctx.current.revert();
  }, []);

  // Escape closes the open sheet
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') closePanel(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (panel) closeBtn.current?.focus({ preventScroll: true });
  }, [panel]);

  function openEnvelope() {
    if (envOpened) return;
    setEnvOpened(true);
    if (c.music && audio.current?.paused) audio.current.play().catch(() => {});
    ctx.current.add(() => {
      const rise = root.current.querySelector('.envelope').offsetHeight * 0.62;
      gsap.killTweensOf(['.seal', '.hint']);
      gsap.timeline({ onComplete: () => setEnvGone(true) })
        .to('.seal', { scale: 0, rotate: -40, autoAlpha: 0, duration: 0.35, ease: 'back.in(2)' })
        .to('.hint', { autoAlpha: 0, duration: 0.2 }, 0)
        .to('.env-flap', { rotateX: 180, duration: 0.7, ease: 'power2.inOut' }, '>-0.05')
        .set('.env-flap', { zIndex: 1 }, '>-0.35')
        .to('.env-letter', { y: -rise, duration: 0.95, ease: 'power2.out' }, '>-0.05')
        .to('.envelope', { y: 90, scale: 0.86, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, '+=0.3')
        .to('.stage-book', { autoAlpha: 1, duration: 0.1 }, '<0.15')
        .fromTo('.book', { scale: 0.9, y: 40 }, { scale: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '<');
    });
  }

  function openBook() {
    if (bookOpened) return;
    setBookOpened(true);
    ctx.current.add(() => {
      gsap.timeline()
        .to('.tap', { autoAlpha: 0, duration: 0.2 })
        .to('.cover', { rotateY: -168, duration: 1.15, ease: 'power2.inOut' }, 0)
        .to('.cover', { autoAlpha: 0, duration: 0.3 }, '-=0.3')
        .from('.in-head > *', { y: 14, autoAlpha: 0, stagger: 0.08, duration: 0.5, ease: 'power2.out' }, '-=0.7')
        .from('.tile', { y: 16, autoAlpha: 0, stagger: 0.07, duration: 0.45, ease: 'power2.out' }, '-=0.35');
    });
  }

  function openPanel(key) { setPanel(key); setShown(key); }
  function closePanel() { setPanel(null); }

  function toggleMusic() {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {}); else a.pause();
  }

  const View = shown ? panels[shown].View : null;

  return (
    <main className="table" ref={root}>
      {!envGone && (
        <section className="stage stage-env">
          <div className="envelope" onClick={openEnvelope}>
            <div className="env-back" />
            <div className="env-letter">
              <div className="letter-in">
                <Sprig size="sm" />
                <span>Walimatul Urus</span>
                <b>{bride} &amp; {groom}</b>
              </div>
            </div>
            <svg className="env-pocket" viewBox="0 0 100 68" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="0,0 50,40 0,68" className="pk-side" />
              <polygon points="100,0 50,40 100,68" className="pk-side" />
              <polygon points="0,68 50,26 100,68" className="pk-bottom" />
            </svg>
            <div className="env-to"><small>Kepada</small><span>{guest}</span></div>
            <svg className="env-flap" viewBox="0 0 100 38" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="0,0 100,0 50,38" />
            </svg>
            <button className="seal" onClick={(e) => { e.stopPropagation(); openEnvelope(); }} aria-label="Buka sampul">
              <span>{bride[0]}&amp;{groom[0]}</span>
            </button>
          </div>
          <p className="hint">Ketuk meterai untuk membuka</p>
        </section>
      )}

      <section className="stage stage-book" aria-hidden={!envOpened}>
        <div className="book-wrap">
          <div className="book">
            <div className="inside" inert={!bookOpened}>
              <div className="in-scroll">
              <header className="in-head">
                <Sprig size="xs" />
                <p className="bismillah">Dengan nama Allah, Yang Maha Pemurah lagi Maha Mengasihani</p>
                <p className="invite">
                  {c.parents.join(' & ')}<br />menjemput <b>{guest}</b> ke majlis perkahwinan anakanda
                </p>
                <h2>{bride} <i>&amp;</i> {groom}</h2>
                <p className="in-date">{hari}, {tarikh} {bulanTahun}</p>
              </header>
              <div className="tiles">
                {tiles.map(([k, i, l]) => (
                  <button key={k} className="tile" onClick={() => openPanel(k)}><Icon id={i} /><span>{l}</span></button>
                ))}
                <button className="tile wide" onClick={() => openPanel('rsvp')}><Icon id="i-rsvp" /><span>RSVP</span></button>
              </div>
              <Band />
              </div>
              <aside className={`sheet${panel ? ' open' : ''}`} aria-hidden={!panel} inert={!panel}>
                <div className="sheet-bar">
                  <h3>{shown ? panels[shown].title : ''}</h3>
                  <button className="x" ref={closeBtn} onClick={closePanel} aria-label="Tutup">Tutup</button>
                </div>
                <div className="sheet-body" key={shown}>{View && <View />}</div>
              </aside>
            </div>

            <button className="cover" onClick={openBook} disabled={bookOpened} aria-label="Buka kad">
              <div className="face front">
                <div className="frame">
                  <Band />
                  <div className="cv-mid">
                    <Sprig size="lg" />
                    <span className="eyebrow">Walimatul Urus</span>
                    <b className="names">{bride}<i>&amp;</i>{groom}</b>
                    <span className="cv-date">{tarikh} · {bulanTahun}</span>
                  </div>
                  <Band />
                </div>
                <span className="tap">Ketuk untuk buka kad</span>
              </div>
              <div className="face back" />
            </button>
          </div>
        </div>
      </section>

      {c.music && (
        <>
          <button className="music" onClick={toggleMusic} aria-label="Muzik" aria-pressed={playing}><Icon id="i-music" /></button>
          <audio ref={audio} src={c.music} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        </>
      )}
    </main>
  );
}
