import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, Mail, MapPin, Minus, Phone, Plus } from 'lucide-react';
import { Label, PageHero, SiteShell } from '../../components/site/Site';
import { supabase } from '../../lib/supabase';
import { LOCATIONS } from '../../lib/locations';
import { SERVICES } from '../../lib/services';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  sort_order: number;
}

const SUBJECTS = [
  ...SERVICES.map(service => service.name),
  'Technology Academy',
  'Product enquiry',
  'Technical support',
  'Billing & payments',
  'Refund request',
  'General enquiry',
];

const NEXT_STEPS = [
  'A member of the team reads your message, not a bot.',
  'We reply within 24 to 48 hours on business days.',
  'If we can help, we arrange a conversation at a time that suits you.',
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: searchParams.get('topic') === 'academy' ? 'Technology Academy' : '',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [lastSubmit, setLastSubmit] = useState(0);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  useEffect(() => {
    supabase
      .from('faqs')
      .select('id, question, answer, sort_order')
      .eq('is_active', true)
      .order('sort_order')
      .then(({ data }) => { if (data) setFaqs(data); });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Basic validation
    if (!form.name.trim() || form.name.trim().length < 2) {
      setFormError('Please enter your full name (at least 2 characters).'); return;
    }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(form.email.trim())) {
      setFormError('Please enter a valid email address.'); return;
    }
    if (!form.subject) { setFormError('Please select a subject.'); return; }
    if (!form.message.trim() || form.message.trim().length < 10) {
      setFormError('Please enter a message (at least 10 characters).'); return;
    }
    if (form.message.trim().length > 5000) {
      setFormError('Message is too long (max 5000 characters).'); return;
    }

    // Client-side rate limit: 60s between submissions
    const now = Date.now();
    if (now - lastSubmit < 60_000) {
      setFormError('Please wait a moment before sending another message.'); return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.functions.invoke('contact-submit', { body: {
        name: form.name.trim().slice(0, 200),
        email: form.email.trim().slice(0, 200),
        subject: form.subject.slice(0, 200),
        message: form.message.trim().slice(0, 5000),
        website: '',
      } });
      if (error) throw error;
      setLastSubmit(Date.now());
      setSent(true);
    } catch {
      setFormError('Failed to send your message. Please try again or email us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteShell>
      <PageHero
        label="Contact"
        title={<>Tell us what you are <span className="sx-gradient-text">trying to change.</span></>}
        lead="Send a short brief and we will route it to the right people. No payment or account is needed to make an enquiry."
        image="/images/company/project-conversation.webp"
        imagePosition="70% 50%"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div className="sx-card relative overflow-hidden p-7 sm:p-10">
            <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-600 via-violet-600 to-pink-500" aria-hidden="true" />
            {sent ? (
              <div className="py-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white"><CheckCircle className="h-7 w-7" /></span>
                <h2 className="mt-6 text-3xl">Message sent.</h2>
                <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
                  Thank you. We will reply within 24 to 48 hours at{' '}
                  <span className="font-semibold text-slate-900">{form.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="sx-btn sx-btn-outline mt-8"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-3xl">Send us a message</h2>
                <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-slate-800">Your name</label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        className="sx-input"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-slate-800">Email address</label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        className="sx-input"
                        placeholder="you@company.com"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-slate-800">What is this about?</label>
                    <select
                      id="contact-subject"
                      value={form.subject}
                      onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                      className="sx-input"
                      required
                    >
                      <option value="">Select a subject</option>
                      {SUBJECTS.map(subject => <option key={subject}>{subject}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-slate-800">Message</label>
                    <textarea
                      id="contact-message"
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      className="sx-input resize-none"
                      rows={7}
                      placeholder="What are you trying to fix, protect or build?"
                      required
                    />
                  </div>
                  {formError && (
                    <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{formError}</p>
                  )}
                  <button type="submit" disabled={loading} className="sx-btn sx-btn-primary disabled:opacity-60">
                    {loading ? 'Sending…' : 'Send message'} <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl bg-blue-50 p-7">
              <Label className="bg-white text-blue-700">Direct</Label>
              <ul className="mt-5 space-y-4">
                <li className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white"><Mail className="h-5 w-5" /></span>
                  <a href="mailto:info@synapvex.com" className="font-grotesk text-xl font-semibold tracking-tight text-[#0d1640] hover:text-blue-700">info@synapvex.com</a>
                </li>
                <li className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white"><Phone className="h-5 w-5" /></span>
                  <a href="tel:+8801321203140" className="text-base font-semibold text-slate-800 hover:text-blue-700">+88 01321-203140</a>
                </li>
                <li className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white"><Clock className="h-5 w-5" /></span>
                  <p className="text-sm leading-6 text-slate-700">Monday to Friday, 9:00am to 6:00pm<br />Weekends by appointment</p>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-violet-50 p-7">
              <Label className="bg-white text-violet-700">What happens next</Label>
              <ol className="mt-5 space-y-4">
                {NEXT_STEPS.map((step, index) => (
                  <li key={step} className="flex gap-3.5 text-[0.9375rem] leading-6 text-slate-700">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-3xl bg-teal-50 p-7">
              <Label className="bg-white text-teal-700">Offices</Label>
              <ul className="mt-5 space-y-5">
                {LOCATIONS.map(location => (
                  <li key={location.key} className="flex gap-3.5">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-teal-600" />
                    <div>
                      <p className="font-grotesk text-lg font-semibold tracking-tight text-[#0d1640]">{location.city}, {location.country}</p>
                      <address className="mt-0.5 text-sm not-italic leading-6 text-slate-600">
                        {location.lines.map(line => <span key={line} className="block">{line}</span>)}
                      </address>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="bg-[#f4f6ff] py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <div className="text-center">
              <Label className="bg-white text-blue-700 shadow-sm">Common questions</Label>
              <h2 className="mt-5 text-4xl leading-[1.08]">Frequently asked.</h2>
            </div>
            <ul className="mt-10 space-y-3">
              {faqs.map(faq => {
                const open = openFaq === faq.id;
                return (
                  <li key={faq.id} className="sx-card !rounded-2xl">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : faq.id)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left font-grotesk text-lg font-semibold tracking-tight text-[#0d1640]"
                    >
                      {faq.question}
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${open ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-700'}`}>
                        {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    {open && <p className="px-6 pb-6 text-base leading-7 text-slate-600">{faq.answer}</p>}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
