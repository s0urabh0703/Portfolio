import React, { useState, useRef } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, Send, Github, Linkedin, MapPin, CheckCircle, Copy } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Contact() {
  const submittingRef = useRef(false);
  const [honeypot, setHoneypot] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    subject: '',
    message: '' 
  });

  const [copyError, setCopyError] = useState(false);
  const handleCopyEmail = async () => {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current) return;

    setFormSent(false);
    setFormError('');

    const data = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    if (Object.values(data).some((value) => !value)) {
      setFormError('Please complete all fields.');
      return;
    }
    if (data.name.length > 100 || data.email.length > 254 ||
        data.subject.length > 150 || data.message.length > 3000) {
      setFormError('One or more fields exceed the allowed length.');
      return;
    }
    if (honeypot.trim()) {
      setFormError('Unable to submit. Please reload or contact me directly.');
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch('https://formspree.io/f/mljnbbla', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ ...data, _gotcha: honeypot }),
        signal: controller.signal,
      });
      if (response.status === 429) {
        setFormError('Submission limit reached. Please try later or contact me directly.');
        return;
      }
      if (!response.ok) throw new Error('Submission failed');

      setFormSent(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setHoneypot('');
    } catch (error) {
      setFormError(error.name === 'AbortError'
        ? 'Request timed out. Your message may have been received. Please wait before retrying.'
        : 'Unable to confirm delivery. Please try again or contact me directly via email.');
    } finally {
      clearTimeout(timeout);
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };


  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 relative bg-[#090a0f]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Direct Info */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <ScrollReveal direction="up">
              <div>
                <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-1">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Get In Touch</span>
                </div>
                <h2 className="text-[clamp(1.75rem,7vw,2.25rem)] sm:text-4xl font-extrabold text-white tracking-tight">Let's Connect</h2>
                <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                  Have an opportunity, project, or idea in mind? I am actively seeking internships and entry-level positions where I can contribute to data science and software engineering initiatives.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={150}>
              <div className="space-y-3 pt-2">
                {/* Email card */}
                <div className="p-4 rounded-xl bg-[#11131c] border border-white/[0.08] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono text-slate-500 block">Direct Email</span>
                    <a href={`mailto:${personalInfo.email}`} className="text-sm font-mono text-cyan-400 hover:underline [overflow-wrap:anywhere]">
                      {personalInfo.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    onClick={handleCopyEmail}
                    className="min-h-[44px] min-w-[44px] shrink-0 justify-center p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white transition-all text-xs flex items-center gap-1 font-mono"
                    title="Copy email address"
                  >
                    {copied ? <CheckCircle className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                <p role="status" className="text-xs text-slate-300">{copied ? "Email copied" : copyError ? "Copy unavailable. Please select the email address manually." : ""}</p>
                {/* Location Card */}
                <div className="p-4 rounded-xl bg-[#11131c] border border-white/[0.08] flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-white/[0.04] text-cyan-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-500 block">Current Location</span>
                    <span className="text-sm text-slate-200">Madhya Pradesh / India</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Socials */}
            <ScrollReveal direction="up" delay={250}>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-lg bg-[#11131c] border border-white/[0.08] hover:border-cyan-500/30 text-xs font-mono text-slate-300 hover:text-cyan-400 transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-lg bg-[#11131c] border border-white/[0.08] hover:border-cyan-500/30 text-xs font-mono text-slate-300 hover:text-cyan-400 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7 min-w-0">
            <ScrollReveal direction="pop" delay={150}>
              <div className="p-4 sm:p-6 lg:p-8 rounded-2xl bg-[#11131c] border border-white/[0.08] relative">
                <h3 className="text-base font-bold text-white mb-1">Send a Message</h3>
                <p className="text-xs font-mono text-slate-400 mb-5">
                  Feel free to leave a direct inquiry or interview invitation.
                </p>

                {formSent && (
                  <div role="status" className="mb-4 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>Message submitted successfully! Thank you for reaching out.</span>
                  </div>
                )}

                {formError && (
                  <div role="alert" className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm break-words">
                    {formError}
                  </div>
                )}

                <form aria-busy={isSubmitting} onSubmit={handleSubmit} className="space-y-4">
                  <div hidden aria-hidden="true">
                    <input
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono text-slate-400 mb-1.5 ">Your Name </label>
                      <input
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        type="text"
                        required
                        maxLength={100}
                        disabled={isSubmitting}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Sharma"
                        className="w-full min-w-0 min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#090a0f] border border-white/[0.08] focus:border-cyan-500 focus:outline-none text-base lg:text-sm text-slate-200 placeholder-slate-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono text-slate-400 mb-1.5">Email Address</label>
                      <input
                        id="contact-email"
                        name="email"
                        autoComplete="email"
                        type="email"
                        required
                        maxLength={254}
                        disabled={isSubmitting}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full min-w-0 min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#090a0f] border border-white/[0.08] focus:border-cyan-500 focus:outline-none text-base lg:text-sm text-slate-200 placeholder-slate-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-400 mb-1.5">Subject / Opportunity </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      maxLength={150}
                      disabled={isSubmitting}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Data Science Internship / Python Developer Role"
                      className="w-full min-w-0 min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#090a0f] border border-white/[0.08] focus:border-cyan-500 focus:outline-none text-base lg:text-sm text-slate-200 placeholder-slate-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono text-slate-400 mb-1.5">Message </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      maxLength={3000}
                        disabled={isSubmitting}
                        value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe the role or project details..."
                      className="w-full min-w-0 min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#090a0f] border border-white/[0.08] focus:border-cyan-500 focus:outline-none text-base lg:text-sm text-slate-200 placeholder-slate-500 transition-colors resize-none"
                    ></textarea>
                  </div>


                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                    <span className="text-[11px] font-mono text-slate-500">
                      * Direct mail links also supported above
                    </span>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-5 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs font-mono transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span>{isSubmitting ? 'Transmitting...' : 'Transmit Message'}</span>
                      {isSubmitting ? (
                        <span className="w-3.5 h-3.5 border-2 border-slate-950/30 border-t-slate-950 rounded-full motion-safe:animate-spin" />
                      ) : <Send className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </form>
              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
}
