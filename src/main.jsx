import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import posthog from 'posthog-js';
import './styles.css';

const copy = {"hero_headline":"Everything I Create, One Place.","hero_subheadline":"Content, channels, and ideas — gathered here so you never have to go looking.","benefits":[{"title":"One Home for Your Attention","body":"No more hunting across platforms. Everything worth seeing is right here, organized and ready."},{"title":"A Brand That Speaks for Itself","body":"Clean design and clear focus let the work do the talking — no noise, no clutter, just the essentials."},{"title":"Stay in the Loop","body":"Drop your email and be the first to know when something new goes live — no algorithms required."}],"how_it_works":[{"title":"Explore the Channels","body":"Browse the platforms and content formats where the work lives. Find what resonates with you."},{"title":"Follow What Fits","body":"Head to the platform that works best for you and hit follow. The content comes to you from there."},{"title":"Get Direct Updates","body":"For the stuff that never makes the feed, leave your email. Occasional, intentional, worth opening."}],"cta_heading":"Stay Connected Without the Feed.","cta_body":"The best updates go straight to your inbox — no middleman, no noise. Join the list and keep it simple.","email_label":"Email","email_placeholder":"you@example.com","submit_label":"Join the list","footer":"© 2024. Built with intention. All rights reserved."};
const meta = {"generation_id":"ef402523-0202-473f-8893-2eec85e4ae0b","generated_page_id":"page_ef402523-0202-473f-8893-2eec85e4ae0b","project_name":"kiloforge-page-ef402523-0202-473f-8893-2ee","cloudflare_project_name":"kiloforge-page-ef402523-0202-473f-8893-2ee","deployment_url":"https://kiloforge-page-ef402523-0202-473f-8893-2ee.pages.dev","site_url":"https://kiloforge-page-ef402523-0202-473f-8893-2ee.pages.dev","environment":"production"};
const apiUrl = import.meta.env.VITE_API_URL || "https://kiloforge-api.shivom-sharma-eng.workers.dev";
const posthogKey = import.meta.env.VITE_POSTHOG_KEY || "phc_pJspaB57dgGxNgovxKv36Q2UxRPJFk4UzBvncNRVo9eQ";
const posthogHost = import.meta.env.VITE_POSTHOG_HOST || "https://us.i.posthog.com";

function track(event, properties = {}) {
  const payload = { ...meta, ...properties };
  if (posthogKey) posthog.capture(event, payload);
  fetch(apiUrl + '/analytics/events', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ event, ...payload }) }).catch(() => {});
}

function App() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');
  useEffect(() => {
    if (posthogKey) posthog.init(posthogKey, { api_host: posthogHost, capture_pageview: false });
    track('landing_page_viewed');
  }, []);

  async function submit(e) {
    e.preventDefault();
    setState('submitting');
    track('cta_email_submit_clicked');
    const response = await fetch(apiUrl + '/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...meta, email, metadata: { source: 'generated_landing_page' } }) }).catch(() => null);
    if (response?.ok) { setState('success'); track('email_capture_submitted'); }
    else { setState('error'); track('email_capture_failed'); }
  }

  return <main>
    <section className="hero"><p className="eyebrow">Early access</p><h1>{copy.hero_headline}</h1><p>{copy.hero_subheadline}</p><a href="#join" className="button">{copy.submit_label}</a></section>
    <section className="grid">{copy.benefits.map((item) => <article className="card" key={item.title}><h2>{item.title}</h2><p>{item.body}</p></article>)}</section>
    <section className="steps"><h2>How it works</h2>{copy.how_it_works.map((item, i) => <div className="step" key={item.title}><span>{i + 1}</span><div><h3>{item.title}</h3><p>{item.body}</p></div></div>)}</section>
    <section id="join" className="cta"><h2>{copy.cta_heading}</h2><p>{copy.cta_body}</p><form onSubmit={submit}><label>{copy.email_label}<input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" placeholder={copy.email_placeholder}/></label><button>{state === 'submitting' ? 'Submitting…' : copy.submit_label}</button></form>{state === 'success' && <p className="success">Thanks — you are on the list.</p>}{state === 'error' && <p className="error">Something went wrong. Please try again.</p>}</section>
    <footer>{copy.footer}</footer>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);