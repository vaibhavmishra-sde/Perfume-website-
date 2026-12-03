'use client';

import { FormEvent, useState } from 'react';
import { signIn, signOut, useSession } from 'next-auth/react';

export default function AccountPage() {
  const { data: session, status } = useSession(); const [mode, setMode] = useState<'login' | 'signup'>('login'); const [error, setError] = useState(''); const [message, setMessage] = useState('');
  const submit = async (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setError(''); setMessage(''); const form = new FormData(event.currentTarget); const payload = { name: String(form.get('name') ?? ''), email: String(form.get('email') ?? ''), password: String(form.get('password') ?? '') };
    if (mode === 'signup') { const response = await fetch('/api/auth/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); const result = await response.json(); if (!response.ok) { setError(result.error ?? 'Unable to sign up.'); return; } setMessage('Account created. You can now sign in.'); setMode('login'); return; }
    const result = await signIn('credentials', { email: payload.email, password: payload.password, redirect: false }); if (result?.error) setError('Invalid email or password.'); else window.location.href = '/';
  };
  return <main className="account-page"><a className="wordmark" href="/">MAISON <i>AURA</i></a><div className="account-panel">{status === 'authenticated' ? <><p className="eyebrow">Your aura</p><h1>Welcome, {session.user.name ?? session.user.email}.</h1><p>Your wishlist is ready for the fragrances that stay with you.</p><button className="outline-cta" onClick={() => signOut({ callbackUrl: '/' })}>Sign out</button></> : <><p className="eyebrow">Private collection</p><h1>{mode === 'login' ? 'Return to your aura.' : 'Create your aura.'}</h1><form onSubmit={submit}>{mode === 'signup' && <input name="name" placeholder="Name" required minLength={2} /> }<input name="email" type="email" placeholder="Email" required /><input name="password" type="password" placeholder="Password (8+ characters)" required minLength={8} />{error && <p className="form-error">{error}</p>}{message && <p className="form-message">{message}</p>}<button className="outline-cta" type="submit">{mode === 'login' ? 'Sign in' : 'Create account'}</button></form><button className="account-switch" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>{mode === 'login' ? 'Create an account' : 'Already have an account? Sign in'}</button></>}</div></main>;
}
