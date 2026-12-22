import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import {
  CONTACT_EMAIL,
  SCOPE_CATEGORIES,
  SERVICE_AREAS,
  type ScopeCategory,
} from '../data/site';

interface ContactSectionProps {
  selectedCategory: ScopeCategory;
  onCategoryChange: (category: ScopeCategory) => void;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to textarea fallback
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactSection({
  selectedCategory,
  onCategoryChange,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [note, setNote] = useState('');
  const [emailCopied, setEmailCopied] = useState(false);
  const [summaryCopied, setSummaryCopied] = useState(false);

  const buildSummaryText = () => {
    const lines = [
      `Service Category: ${selectedCategory}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      location.trim() ? `Location: ${location.trim()}` : null,
      '',
      'Project Notes:',
      note.trim() || '(Add a quick description of your setup, timeline, or goals.)',
    ].filter((line): line is string => line !== null);
    return lines.join('\n');
  };

  const mailtoSubject = `Project Inquiry — ${selectedCategory}`;
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    mailtoSubject,
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(CONTACT_EMAIL);
    if (ok) {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2400);
    }
  };

  const handleCopySummary = async () => {
    const formatted = `To: ${CONTACT_EMAIL}\nSubject: ${mailtoSubject}\n\n${buildSummaryText()}`;
    const ok = await copyTextToClipboard(formatted);
    if (ok) {
      setSummaryCopied(true);
      window.setTimeout(() => setSummaryCopied(false), 2600);
    }
  };

  return (
    <section id="contact" className="py-18 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.16em] text-amber-400 uppercase">
            Start a Conversation
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            Tell me what you&apos;re trying to build or fix.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Send a direct email or use the lightweight scope helper below to draft a clean project
            note—no forms stored in third-party CRMs, no tracking scripts.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Direct Contact Card */}
          <div className="gunmetal-card flex flex-col justify-between rounded-xl p-6 sm:p-7 lg:col-span-5">
            <div>
              <span className="font-mono text-[11px] tracking-[0.14em] text-sky-400 uppercase">
                Direct Line to Shane
              </span>

              <div className="mt-4 rounded-lg border border-slate-800 bg-[#0b0f17] p-4">
                <p className="font-mono text-[11px] text-slate-400 uppercase">Email</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-1 block break-all font-mono text-sm font-semibold text-slate-100 transition-colors hover:text-amber-400 sm:text-[15px]"
                >
                  {CONTACT_EMAIL}
                </a>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-[#121826] px-3.5 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-amber-500/60 hover:text-amber-300"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Project Inquiry — Gerhartz Technologies')}`}
                    className="inline-flex items-center gap-2 rounded-md bg-amber-600 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-amber-500"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-5 text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-slate-100">Southwest Nebraska Service Area</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                      {SERVICE_AREAS.join(', ')} &amp; surrounding rural communities. Remote work
                      available for static websites and custom local-first web apps.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-slate-800/80 bg-[#0b0f17]/70 px-4 py-3 font-mono text-[11px] leading-relaxed text-slate-400">
              Straight answers on feasibility, ballpark budget, and timeline—even if the best
              solution is simpler than expected.
            </div>
          </div>

          {/* Right: Lightweight Project Scope Helper */}
          <div className="gunmetal-card rounded-xl p-6 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-semibold tracking-tight text-slate-100">
                Project Scope Helper
              </h3>
              <span className="font-mono text-[11px] text-slate-400">
                Zero backend · Formats email or clipboard brief
              </span>
            </div>

            {/* Category Selector */}
            <div className="mt-5">
              <label className="block font-mono text-[11px] tracking-[0.12em] text-slate-400 uppercase">
                1. Pick a Service Category
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SCOPE_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => onCategoryChange(category)}
                      aria-pressed={active}
                      className={`rounded-md border px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'border-amber-500/80 bg-amber-500/15 text-amber-200'
                          : 'border-slate-800 bg-[#0b0f17]/80 text-slate-300 hover:border-slate-700 hover:text-slate-100'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Name & Location */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="scope-name"
                  className="block font-mono text-[11px] tracking-[0.12em] text-slate-400 uppercase"
                >
                  Your Name (optional)
                </label>
                <input
                  id="scope-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Miller"
                  className="mt-1.5 w-full rounded-md border border-slate-800 bg-[#0b0f17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="scope-location"
                  className="block font-mono text-[11px] tracking-[0.12em] text-slate-400 uppercase"
                >
                  Town / Location (optional)
                </label>
                <input
                  id="scope-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Palisade, McCook, rural ranch"
                  className="mt-1.5 w-full rounded-md border border-slate-800 bg-[#0b0f17] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Brief Note */}
            <div className="mt-4">
              <label
                htmlFor="scope-note"
                className="block font-mono text-[11px] tracking-[0.12em] text-slate-400 uppercase"
              >
                2. Brief Note
              </label>
              <textarea
                id="scope-note"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share the basics—distance between buildings, event date, number of cameras/TVs, or what you'd like built."
                className="mt-1.5 w-full resize-y rounded-md border border-slate-800 bg-[#0b0f17] px-3.5 py-2.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-600 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-500"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Open Pre-Filled Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-700 bg-[#0b0f17] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/70 hover:text-sky-300"
              >
                {summaryCopied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span>Summary Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    <span>Copy Project Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
