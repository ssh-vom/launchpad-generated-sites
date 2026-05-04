import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import posthog from 'posthog-js';
import './styles.css';

const copy = {"hero_headline":"Screen Smarter. Hire Faster. Focus on the Candidates Who Matter.","hero_subheadline":"Your AI recruiting assistant automatically reviews incoming applications, surfaces the most relevant candidate information, and clears the path so you can spend your time where it counts — building relationships and making great hires.","benefits":[{"title":"Cut Through the Resume Backlog","body":"Stop spending hours sifting through stacks of applications. Your AI assistant processes incoming candidates continuously, so your pipeline stays organized and actionable — no matter the volume."},{"title":"Surface What Actually Matters","body":"Get a clear, structured view of each applicant's relevant skills, experience, and fit signals — without reading every resume line by line. Make informed decisions in a fraction of the time."},{"title":"Prioritize Your Highest-Potential Candidates","body":"Focus your energy on the applicants most worth your attention. The AI ranks and flags strong matches against your role criteria, so your shortlist builds itself as applications come in."},{"title":"Keep Your Entire Pipeline Moving","body":"Eliminate the bottleneck of manual first-pass screening. With initial review handled automatically, every candidate gets timely attention and no qualified applicant slips through the cracks."},{"title":"Built to Work Alongside Your Expertise","body":"This isn't a black box making decisions for you. The AI surfaces information and highlights signals — you stay in control, applying your judgment where it matters most."}],"how_it_works":[{"title":"1. Connect Your Candidate Pipeline","body":"Integrate with your existing applicant tracking system or upload job requirements directly. Set your screening criteria once and the AI is ready to work through every new application as it arrives."},{"title":"2. AI Reviews and Structures Each Application","body":"As candidates apply, the assistant automatically reads, parses, and analyzes each resume and application. It extracts relevant qualifications, flags key details, and organizes the information into a clean, consistent format."},{"title":"3. Your Shortlist Rises to the Top","body":"Candidates are ranked against your role criteria and surfaced in priority order. You open your dashboard to a clear, organized view of who deserves your attention — no digging required."},{"title":"4. You Focus on the Human Work","body":"With the manual first-pass handled, you move straight to meaningful conversations, structured interviews, and the relationship-building that actually drives great hiring outcomes."}],"cta_heading":"Be the First to Streamline Your Screening Workflow","cta_body":"Join fellow recruiting professionals who are ready to stop drowning in applications and start spending their time on work that makes a real difference. Enter your email to get early access and updates.","email_label":"Work Email","email_placeholder":"you@yourcompany.com","submit_label":"Get Early Access","footer":"© 2024 AI Recruiting Assistant. Built for recruiting professionals who value their time. We respect your privacy and will never share your information."};
const meta = {"generation_id":"5d9363af-7c1a-4463-be92-eafa5644ddc5","generated_page_id":"page_5d9363af-7c1a-4463-be92-eafa5644ddc5","project_name":"kiloforge-page-5d9363af-7c1a-4463-be92-eaf","cloudflare_project_name":"kiloforge-page-5d9363af-7c1a-4463-be92-eaf","deployment_url":"https://kiloforge-page-5d9363af-7c1a-4463-be92-eaf.pages.dev","site_url":"https://kiloforge-page-5d9363af-7c1a-4463-be92-eaf.pages.dev","environment":"production"};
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