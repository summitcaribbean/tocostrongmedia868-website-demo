'use client';

import { ArrowLeft, Copy } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { instagram } from '@/content/media';
import { services, type ServiceId } from '@/content/services';
import { Picture } from './picture';
import { Button, External } from './ui';

const kinds = ['Carnival or J’ouvert', 'Fete, cruise or live event', 'Brand or promoter collaboration', 'Private event', 'Something else'];
const steps = ['What are we covering?', 'Tell us about the event', 'How do we reach you?'];
const labels = { service: 'Service', kind: 'Kind of event', project: 'Event name', date: 'Date', location: 'Location', duration: 'Hours of coverage',
  details: 'What to capture', budget: 'Budget', name: 'Name', email: 'Email', phone: 'Phone or WhatsApp' };
type Key = keyof typeof labels;
const perStep: Key[][] = [['service', 'kind'], ['project', 'date', 'location', 'duration', 'details', 'budget'], ['name', 'email', 'phone']];
const problems: Partial<Record<Key, string>> = {
  service: 'Choose photography, videography or both.', kind: 'Choose the kind of event.', project: 'Give the event a name, even a working one.',
  location: 'Add a venue, town or route.', details: 'Add a line about what the camera should catch.', name: 'Add your name.', email: 'Add an email address like name@example.com.',
};

export function Inquiry({ service, collaboration }: { service: ServiceId | ''; collaboration: boolean }) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [notice, setNotice] = useState('');
  const [draft, setDraft] = useState('');
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [values, setValues] = useState<Record<Key, string>>({ service, kind: collaboration ? kinds[2] : '', project: '', date: '', location: '', duration: '',
    details: '', budget: '', name: '', email: '', phone: '' });
  const heading = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    const top = heading.current?.closest('.booking')?.getBoundingClientRect().top ?? 0;
    if (top < 0) scrollBy({ top: top - 90 });
  }, [step, done]);

  const set = (key: Key, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };
  const show = (key: Key) => key === 'service' ? services.find(({ id }) => id === values.service)?.title ?? '' :
    key === 'date' && values.date ? new Intl.DateTimeFormat('en-TT', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(values.date)) : values[key].trim();
  const filled = (Object.keys(labels) as Key[]).filter((key) => show(key));
  const written = ['Hi Toco Strong Media, I’d like to ask about coverage.', '', ...filled.map((key) => labels[key] + ': ' + show(key))].join('\n');

  function check(index: number) {
    const found: Partial<Record<Key, string>> = {};
    for (const key of perStep[index]) {
      const missing = !values[key].trim() || (key === 'email' && !/^\S+@\S+\.\S+$/.test(values.email.trim()));
      if (problems[key] && missing) found[key] = problems[key];
    }
    setErrors(found);
    const first = perStep[index].find((key) => found[key]);
    if (first) requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[name="' + first + '"]')?.focus());
    return !first;
  }
  function go(target: number) { moved.current = true; setDone(false); setNotice(''); setStep(target); }
  function submit(event: FormEvent) {
    event.preventDefault();
    if (!check(step)) return;
    moved.current = true;
    if (step < 2) setStep(step + 1);
    else { setDraft(written); setDone(true); }
  }
  async function copy() {
    try { await navigator.clipboard.writeText(draft); setNotice('Draft copied. Paste it into a message to Toco Strong Media.'); }
    catch { setNotice('Your browser blocked copying. Select the text in the box and copy it.'); }
  }

  const props = (key: Key) => ({ name: key, id: 'field-' + key, value: values[key], 'aria-invalid': !!errors[key], 'aria-describedby': errors[key] ? 'error-' + key : undefined,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(key, event.target.value) });
  const problem = (key: Key) => errors[key] && <span className="field-error" id={'error-' + key}>{errors[key]}</span>;
  const optional = <small>optional</small>;

  const rows: [string, Key[]][] = [['Coverage', ['service', 'kind']], ['Event', ['project', 'date', 'location', 'duration']], ['Brief', ['details', 'budget']], ['Contact', ['name', 'email', 'phone']]];

  return <div className="booking-table">
  <aside className="call-sheet" aria-label="Call sheet preview">
    <header><Image src="/media/branding/badge.webp" width={58} height={58} alt="" /><p className="face">Call sheet</p><span>Draft</span></header>
    {rows.map(([title, keys]) => <section key={title}><h3>{title}</h3><dl>{keys.map((key) => <div key={key}><dt>{labels[key]}</dt><dd className={show(key) ? 'is-in' : undefined} key={show(key) ? 'in' : 'out'}>{show(key) || '\u00a0'}</dd></div>)}</dl></section>)}
  </aside>
  <div className="booking">
    <ol className="booking-steps" aria-label="Progress">{steps.map((title, index) => <li key={title} data-state={done || index < step ? 'done' : index === step ? 'now' : 'next'}
      aria-current={!done && index === step ? 'step' : undefined}>
      <button type="button" disabled={!done && index >= step} onClick={() => go(index)}><span className="sr-only">Step {index + 1}: </span>{['Service', 'Event', 'Contact'][index]}</button></li>)}</ol>
    {done ? <section className="booking-panel" aria-labelledby="draft-title">
      <h2 ref={heading} tabIndex={-1} id="draft-title" className="face">Your draft is prepared</h2>
      <p>Nothing has been sent and no date is held. Change anything you like, copy it, then message it to Toco Strong Media on Instagram.</p>
      <label className="booking-draft"><span className="sr-only">Enquiry draft</span><textarea value={draft} rows={Math.min(18, draft.split('\n').length + 1)} onChange={(event) => { setDraft(event.target.value); setNotice(''); }} /></label>
      <div className="row"><Button onClick={copy}><Copy size={18} /> Copy the draft</Button><External href={instagram} tone="line">Open Instagram</External>
        <button type="button" className="text-link" onClick={() => go(1)}><ArrowLeft size={17} /> Edit the details</button></div>
      <p role="status" className="booking-notice">{notice}</p>
    </section> :
    <form ref={form} className="booking-panel" onSubmit={submit} noValidate aria-labelledby="step-title" key={step}>
      <h2 ref={heading} tabIndex={-1} id="step-title" className="face">{steps[step]}</h2>
      {step === 0 && <>
        <fieldset aria-describedby={errors.service ? 'error-service' : undefined}><legend>Service</legend>
          <div className="choice-pictures">{services.map(({ id, title, still }) => <label key={id}>
            <input type="radio" name="service" value={id} checked={values.service === id} onChange={() => set('service', id)} />
            <span><Picture still={still} sizes="(max-width: 899px) 33vw, 18vw" decorative eager /></span><b>{title}</b></label>)}</div>{problem('service')}</fieldset>
        <fieldset aria-describedby={errors.kind ? 'error-kind' : undefined}><legend>Kind of event</legend>
          <div className="choice-words">{kinds.map((kind) => <label key={kind}><input type="radio" name="kind" value={kind} checked={values.kind === kind} onChange={() => set('kind', kind)} /><span>{kind}</span></label>)}</div>{problem('kind')}</fieldset>
      </>}
      {step === 1 && <div className="fields">
        <label className="wide">Event name<input maxLength={120} {...props('project')} />{problem('project')}</label>
        <label>Date {optional}<input type="date" {...props('date')} /></label>
        <label>Hours of coverage {optional}<input maxLength={80} placeholder="For example, 3pm to 7pm" {...props('duration')} /></label>
        <label className="wide">Location<input maxLength={160} placeholder="Venue, town or route" {...props('location')} />{problem('location')}</label>
        <label className="wide">{values.kind === kinds[2] ? 'What should this do for your event or brand?' : 'What should the camera catch?'}
          <textarea rows={4} maxLength={1600} {...props('details')} />{problem('details')}</label>
        <label className="wide">Budget {optional}<input maxLength={80} placeholder="A range is fine" {...props('budget')} /></label>
      </div>}
      {step === 2 && <>
        <div className="fields">
          <label className="wide">Your name<input autoComplete="name" maxLength={100} {...props('name')} />{problem('name')}</label>
          <label>Email<input type="email" autoComplete="email" maxLength={160} {...props('email')} />{problem('email')}</label>
          <label>Phone or WhatsApp {optional}<input type="tel" autoComplete="tel" maxLength={45} {...props('phone')} /></label>
        </div>
        <div className="booking-review"><h3>Check the details</h3>
          {[0, 1].map((index) => <dl key={index}>{perStep[index].filter((key) => show(key)).map((key) => <div key={key}><dt>{labels[key]}</dt><dd>{show(key)}</dd></div>)}
            <button type="button" className="text-link" onClick={() => go(index)}>Edit {index ? 'event' : 'service'}</button></dl>)}</div>
      </>}
      <div className="row booking-actions"><Button type="submit">{step === 2 ? 'Prepare the draft' : 'Continue'}</Button>
        {step > 0 && <button type="button" className="text-link" onClick={() => go(step - 1)}><ArrowLeft size={17} /> Back</button>}</div>
    </form>}
  </div></div>;
}
