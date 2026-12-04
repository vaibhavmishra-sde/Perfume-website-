'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { fragrances as localFragrances, type Fragrance } from '@/lib/fragrances';
import WishlistButton from '@/components/WishlistButton';
import AddToCartButton from '@/components/AddToCartButton';
import CommerceHome from '@/components/CommerceHome';

function Asset({ src, className, alt }: { src: string; className?: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed && className?.includes('particle-layer')) return <div className={className} aria-hidden="true" />;
  if (failed) return <div className={`asset-placeholder ${className ?? ''}`} aria-label={`${alt} placeholder`}><span>MAISON AURA</span></div>;
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}

export default function Home() {
  const [fragrances, setFragrances] = useState<Fragrance[]>(localFragrances);
  const [active, setActive] = useState(0); const [direction, setDirection] = useState(1);
  const heroRef = useRef<HTMLElement>(null); const bottleRef = useRef<HTMLImageElement>(null); const sceneRef = useRef<HTMLDivElement>(null); const transitionRef = useRef<gsap.core.Timeline | null>(null);
  const item = fragrances[active];

  useEffect(() => {
    let cancelled = false;
    fetch('/api/fragrances')
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Fragrance API unavailable')))
      .then((records: Array<Fragrance & { topNotes: string[]; heartNotes: string[]; baseNotes: string[] }>) => {
        if (cancelled) return;
        const apiFragrances = records.map(({ topNotes, heartNotes, baseNotes, ...fragrance }, index) => ({ ...fragrance, index: String(index + 1).padStart(2, '0'), top: topNotes, heart: heartNotes, base: baseNotes }));
        if (!cancelled && apiFragrances.length > 0) setFragrances(apiFragrances);
      })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, []);

  useEffect(() => { gsap.registerPlugin(ScrollTrigger); const ctx = gsap.context(() => { gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => gsap.fromTo(el, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 84%' } })); }); return () => ctx.revert(); }, []);

  useEffect(() => {
    const next = fragrances[(active + 1) % fragrances.length]; const preload = new Image(); preload.src = next.background;
    transitionRef.current?.kill();
    const tl = gsap.timeline();
    transitionRef.current = tl;
    gsap.set('.hero-copy > *', { opacity: 1, y: 0 });
    tl.fromTo('.hero-copy > *', { y: direction * 20 }, { y: 0, stagger: 0.045, duration: 0.45, ease: 'power2.out' }, 0.08)
      .fromTo('.particle-layer', { opacity: 0 }, { opacity: 0.8, duration: 0.7 }, 0.15);
    return () => { if (transitionRef.current === tl) transitionRef.current = null; tl.kill(); };
  }, [active, direction]);

  const change = (step: number) => { setDirection(step > 0 ? 1 : -1); setActive((current) => (current + step + fragrances.length) % fragrances.length); };
  useEffect(() => {
    const timer = window.setInterval(() => {
      setDirection(1);
      setActive((current) => (current + 1) % fragrances.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => { const el = sceneRef.current; if (!el) return; const move = (e: PointerEvent) => { if (window.innerWidth < 900) return; const x = (e.clientX / window.innerWidth - .5) * 10; const y = (e.clientY / window.innerHeight - .5) * 8; gsap.to('.bottle-wrap', { x, y, duration: .8, overwrite: true }); }; el.addEventListener('pointermove', move); return () => el.removeEventListener('pointermove', move); }, []);

  return <main style={{ '--c1': item.palette[0], '--c2': item.palette[1], '--c3': item.palette[2] } as React.CSSProperties}>
    <nav className="nav"><a className="wordmark" href="#top">MAISON <i>AURA</i></a><div className="nav-links"><a href="#collection">Collection</a><a href="#story">Our Story</a><a href="#discover">Discover</a></div><button className="menu" aria-label="Open menu">☰</button></nav>
    <section id="top" ref={heroRef} className="hero">
      <div ref={sceneRef} className="hero-scene" style={{ backgroundColor: item.palette[1], backgroundImage: `linear-gradient(90deg, rgba(9,8,7,.88) 0%, rgba(9,8,7,.18) 55%, rgba(9,8,7,.35) 100%), url(${item.background})` }}><div className="bottle-wrap" key={item.slug}><Asset src={item.bottle} alt={`${item.name} perfume bottle`} className="bottle" /><div className="bottle-label" aria-label="Maison Aura brand label"><span>MAISON</span><strong>AURA</strong></div></div></div>
      <div className="hero-copy"><p className="eyebrow">Eau de parfum</p><h1>{item.name}</h1><p className="tagline">{item.tagline}</p><p className="description">{item.description}</p><div className="notes-inline"><span>{item.top[0]}</span><span>{item.heart[0]}</span><span>{item.base[0]}</span></div><button className="text-cta" onClick={() => document.querySelector('#notes')?.scrollIntoView({ behavior: 'smooth' })}>Discover fragrance <b>↘</b></button><WishlistButton fragranceId={item.id} /><AddToCartButton fragrance={item} /></div>
    </section>
    <CommerceHome />
    <section id="collection" className="collection section-pad"><div className="section-heading reveal"><p className="eyebrow">The collection</p><h2>Six moods.<br /><em>One aura.</em></h2></div><div className="collection-grid">{fragrances.map((fragrance, index) => <button key={fragrance.slug} className={`collection-tile reveal ${index === active ? 'is-active' : ''}`} onClick={() => { setDirection(index > active ? 1 : -1); setActive(index); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><span>{fragrance.index}</span><div className="tile-art" style={{ background: `radial-gradient(circle at 50% 40%, ${fragrance.palette[0]}, ${fragrance.palette[1]})` }}><Asset src={fragrance.bottle} alt="" /></div><strong>{fragrance.name}</strong><small>{fragrance.tagline}</small></button>)}</div></section>
    <section id="notes" className="notes-section section-pad"><div className="section-heading reveal"><p className="eyebrow">The composition / {item.index}</p><h2>Notes that linger<br /><em>before you leave.</em></h2></div><div className="notes-grid">{[['Top notes', item.top], ['Heart notes', item.heart], ['Base notes', item.base]].map(([label, notes]) => <div className="note-column reveal" key={label as string}><p className="eyebrow">{label as string}</p>{(notes as string[]).map(note => <p key={note}>{note}</p>)}</div>)}</div></section>
    <section id="story" className="story section-pad reveal"><div className="story-image"><div className="story-orb" /></div><div className="story-copy"><p className="eyebrow">Our story / 1987—∞</p><h2>Perfume as<br /><em>portraiture.</em></h2><p>MAISON AURA began with a single question: what does a memory feel like before it becomes a story? We compose in light, shadow, texture, and the unrepeatable rhythm of skin.</p><a className="text-cta" href="#discover">Read our story <b>↘</b></a></div></section>
    <section id="discover" className="final-cta section-pad"><p className="eyebrow">Enter the aura</p><h2>Find the fragrance<br /><em>that finds you.</em></h2><button className="outline-cta" onClick={() => document.querySelector('#collection')?.scrollIntoView({ behavior: 'smooth' })}>Explore the collection <span>↗</span></button></section>
    <footer className="footer"><span className="wordmark">MAISON <i>AURA</i></span><span>© 2026 Maison Aura</span><span>Concept experience / Demo only</span><a href="#top">Back to top ↑</a></footer>
  </main>;
}
