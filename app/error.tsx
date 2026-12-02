'use client';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <main className="loading-screen"><div><p>MAISON AURA</p><p>Something interrupted the experience.</p><button className="outline-cta" onClick={() => reset()}>Reload experience</button></div></main>;
}
