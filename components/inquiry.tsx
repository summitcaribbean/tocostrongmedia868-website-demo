'use client';

import { ArrowLeft, ArrowRight, Copy, MessageCircle } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { instagram } from '@/content/media';

const services = [
  ['photography', 'Photography'], ['videography', 'Videography'], ['both', 'Photography and videography'],
];
const projectTypes = ['Carnival or J’ouvert', 'Live event or fete', 'Brand or promoter collaboration', 'Private event', 'Other project'];

type Fields = {
  service: string; type: string; project: string; date: string; location: string; duration: string;
  name: string; email: string; phone: string; details: string; budget: string;
};

export function Inquiry({ initialService, partnership }: { initialService: string; partnership: boolean }) {
  const [fields, setFields] = useState<Fields>({
    service: initialService, type: partnership ? projectTypes[2] : '', project: '', date: '', location: '', duration: '',
    name: '', email: '', phone: '', details: '', budget: '',
  });
  const [review, setReview] = useState(false);
  const [copied, setCopied] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const firstField = useRef<HTMLSelectElement>(null);
  const field = (key: keyof Fields) => ({
    name: key, value: fields[key],
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setFields((current) => ({ ...current, [key]: event.target.value })),
  });

  const rows: [string, string][] = [
    ['Service', services.find(([value]) => value === fields.service)?.[1] ?? ''], ['Project type', fields.type],
    ['Project name', fields.project], ['Preferred date', fields.date], ['Location', fields.location],
    ['Estimated duration', fields.duration], ['Name', fields.name], ['Email', fields.email],
    ['Phone or WhatsApp', fields.phone], ['Details', fields.details], ['Budget', fields.budget],
  ];
  const filledRows = rows.filter(([, value]) => value.trim().length);
  const summary = ['Hi Toco Strong Media, I’d like to enquire about a shoot.', '',
    ...filledRows.map(([label, value]) => label + ': ' + value.trim())].join('\n');

  function reviewProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReview(true);
    setCopied('');
    requestAnimationFrame(() => heading.current?.focus());
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied('Enquiry draft copied.');
    } catch {
      setCopied('Copy the draft from the text box below.');
    }
  }

  if (review) return <section className="inquiry-panel">
    <p className="eyebrow">Step 2 of 2</p><h2 ref={heading} tabIndex={-1}>Review your enquiry</h2>
    <p>This demo prepares a draft. It sends no information and makes no reservation.</p>
    <dl className="review-grid">{filledRows.map(([label, value]) =>
      <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <div className="action-row">
      <button type="button" className="button button-accent" onClick={copy}><Copy size={17} /> Copy enquiry draft</button>
      <a href={instagram} target="_blank" rel="noreferrer" className="button button-ghost"><MessageCircle size={16} /> Open Instagram
        <span className="sr-only"> (opens a new tab)</span></a>
      <button type="button" className="text-link" onClick={() => { setReview(false); requestAnimationFrame(() => firstField.current?.focus()); }}>
        <ArrowLeft size={16} /> Edit details</button>
    </div>
    <p className="form-status" role="status">{copied}</p>
    {copied.startsWith('Copy the') && <label className="form-field">Enquiry draft<textarea readOnly value={summary} rows={7} /></label>}
  </section>;

  return <form className="inquiry-panel" onSubmit={reviewProject}>
    <p className="eyebrow">Step 1 of 2</p><h2>Tell us about the shoot</h2>
    <p>Start with what you know. You can review the draft before copying it.</p>
    <div className="form-grid">
      <label className="form-field">Media service<select ref={firstField} required {...field('service')}>
        <option value="">Choose a service</option>{services.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select></label>
      <label className="form-field">Project type<select required {...field('type')}>
        <option value="">Choose a project type</option>{projectTypes.map((type) => <option key={type}>{type}</option>)}
      </select></label>
      <label className="form-field">Event or project name<input required maxLength={120} {...field('project')} /></label>
      <label className="form-field">Preferred date <span>(optional)</span><input type="date" {...field('date')} /></label>
      <label className="form-field">Location<input required maxLength={160} {...field('location')} /></label>
      <label className="form-field">Estimated duration <span>(optional)</span><input maxLength={80} {...field('duration')} /></label>
      <label className="form-field">Your name<input autoComplete="name" required maxLength={100} {...field('name')} /></label>
      <label className="form-field">Email<input type="email" autoComplete="email" required maxLength={160} {...field('email')} /></label>
      <label className="form-field">Phone or WhatsApp <span>(optional)</span><input type="tel" autoComplete="tel" maxLength={45} {...field('phone')} /></label>
      <label className="form-field">Budget range <span>(optional)</span><input maxLength={80} {...field('budget')} /></label>
      <label className="form-field form-wide">{fields.type === projectTypes[2] ? 'What should the content do for your event or brand?' :
        fields.service === 'photography' ? 'Which people and moments should we photograph?' :
        fields.service === 'videography' ? 'What should the film capture?' : 'What should the coverage capture?'}
        <textarea rows={4} maxLength={1600} required {...field('details')} />
      </label>
    </div>
    <div className="action-row"><button type="submit" className="button button-accent">Review enquiry <ArrowRight size={18} /></button></div>
  </form>;
}
