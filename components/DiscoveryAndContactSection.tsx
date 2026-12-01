'use client';

import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {PARTNER_CHANNELS, type PartnerChannel} from '@/lib/fragrances';
import {useSmoothScroll} from './SmoothScrollProvider';
import WordRevealHeading from './WordRevealHeading';
import type {NavSectionKey} from './Navbar';

interface DiscoveryAndContactSectionProps {
  onOpenFollowModal: () => void;
  onSelectNav: (key: NavSectionKey) => void;
  onSelectPartner: (partner: PartnerChannel) => void;
}

export default function DiscoveryAndContactSection({
  onOpenFollowModal,
  onSelectNav,
  onSelectPartner,
}: DiscoveryAndContactSectionProps) {
  const {scrollToTop} = useSmoothScroll();

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Fragrance Consultation');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 380);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('concierge@luxaura.studio');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setStatus('error');
      setErrorText('Please complete your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setErrorText('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorText('');

    setTimeout(() => {
      setStatus('sent');
    }, 450);
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setTopic('Fragrance Consultation');
    setMessage('');
    setStatus('idle');
    setErrorText('');
  };

  return (
    <>
      {/* Bottom Discovery Banner matching reference */}
      <section id="collections" className="bg-[#F7F9FB] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="relative overflow-hidden rounded-3xl border border-[#DCE4ED] bg-gradient-to-br from-[#EAF0F6] via-[#F7F9FB] to-[#E2EAF2] px-6 py-12 text-center shadow-[0_18px_45px_rgba(26,51,75,0.06)] sm:px-12 sm:py-16"
          >
            <div className="mx-auto max-w-2xl rounded-2xl border border-white/80 bg-white/65 px-6 py-9 backdrop-blur-md sm:px-10 sm:py-11">
              <WordRevealHeading
                as="h2"
                text="Discover Your Signature Scent and Elevate Your Everyday Moments"
                className="font-serif text-2xl font-medium leading-snug tracking-tight text-[#161B22] text-balance sm:text-4xl"
              />
              <p className="mx-auto mt-3.5 max-w-lg text-xs leading-relaxed text-[#5A6577] sm:text-sm">
                At Luxaura, we believe everyone deserves a unique fragrance. Explore our
                premium collection and find the perfect scent to make every moment special.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onOpenFollowModal}
                  className="rounded-full bg-[#1A334B] px-7 py-2.5 text-xs font-medium text-white shadow-[0_8px_20px_rgba(26,51,75,0.2)] hover:bg-[#122538] cursor-pointer whitespace-nowrap transition-colors sm:text-sm"
                >
                  Follow Us
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section directly below Discovery Banner */}
      <section id="contact" className="border-t border-[#E5EAF0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Concierge & Atelier Information */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#5A6577]">
                  Bespoke Scent Concierge
                </p>
                <WordRevealHeading
                  as="h2"
                  text="Connect with the Luxaura Atelier"
                  className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#161B22] text-balance sm:text-4xl"
                />
                <p className="mt-3 text-sm leading-relaxed text-[#5A6577]">
                  Whether you are seeking personalized fragrance layering advice, corporate
                  gifting, or a content creator collaboration, our perfumery specialists
                  respond within one business day.
                </p>

                <div className="mt-8 space-y-4 border-t border-[#EDF1F5] pt-6">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F9FB] text-[#1A334B]">
                      <i className="ri-mail-send-line text-base" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#161B22]">
                        Client &amp; Creator Concierge
                      </p>
                      <div className="mt-0.5 flex items-center gap-2">
                        <span className="text-sm text-[#5A6577]">
                          concierge@luxaura.studio
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="text-xs font-medium text-[#1A334B] underline underline-offset-4 hover:text-[#122538] cursor-pointer"
                        >
                          {copiedEmail ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F9FB] text-[#1A334B]">
                      <i className="ri-map-pin-2-line text-base" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#161B22]">
                        Flagship Salon
                      </p>
                      <p className="mt-0.5 text-sm text-[#5A6577]">
                        Senopati Gallery No. 48, Jakarta · Tue–Sun, 10:00–20:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2.5 pt-4">
                {PARTNER_CHANNELS.map((partner) => (
                  <button
                    key={partner.id}
                    type="button"
                    onClick={() => onSelectPartner(partner)}
                    aria-label={`Open ${partner.name} channel`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E5EAF0] bg-[#F7F9FB] px-3.5 py-1.5 text-xs font-medium text-[#161B22] hover:border-[#1A334B] hover:bg-white cursor-pointer transition-colors"
                  >
                    <i className={`${partner.iconClass} text-sm text-[#1A334B]`} aria-hidden="true" />
                    <span>{partner.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-[#E5EAF0] bg-[#FAFBFC] p-6 sm:p-8">
                {status === 'sent' ? (
                  <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1A334B] text-white">
                      <i className="ri-check-line text-2xl" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-medium text-[#161B22]">
                      Inquiry Received
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-[#5A6577]">
                      Thank you, <span className="font-semibold text-[#161B22]">{name}</span>.
                      Your message regarding <span className="font-medium">{topic}</span> has
                      been logged for our atelier team at{' '}
                      <span className="font-medium">{email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="mt-6 rounded-full border border-[#D4DCE4] bg-white px-6 py-2 text-xs font-medium text-[#161B22] hover:border-[#1A334B] cursor-pointer transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#161B22]"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Clara Wijaya"
                          required
                          className="mt-1.5 w-full rounded-xl border border-[#DCE4ED] bg-white px-3.5 py-2.5 text-sm text-[#161B22] placeholder:text-[#98A4B3] focus:border-[#1A334B] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#161B22]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="clara@example.com"
                          required
                          className="mt-1.5 w-full rounded-xl border border-[#DCE4ED] bg-white px-3.5 py-2.5 text-sm text-[#161B22] placeholder:text-[#98A4B3] focus:border-[#1A334B] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-[#161B22]"
                      >
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#DCE4ED] bg-white px-3.5 py-2.5 text-sm text-[#161B22] focus:border-[#1A334B] focus:outline-none cursor-pointer"
                      >
                        <option value="Fragrance Consultation">Fragrance Consultation</option>
                        <option value="Content Creator Partnership">
                          Content Creator Partnership
                        </option>
                        <option value="Order & Delivery Support">
                          Order &amp; Delivery Support
                        </option>
                        <option value="Bespoke Gifting & Events">
                          Bespoke Gifting &amp; Events
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#161B22]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about the scent notes you love or your inquiry..."
                        required
                        className="mt-1.5 w-full resize-none rounded-xl border border-[#DCE4ED] bg-white px-3.5 py-2.5 text-sm text-[#161B22] placeholder:text-[#98A4B3] focus:border-[#1A334B] focus:outline-none"
                      />
                    </div>

                    {status === 'error' && errorText ? (
                      <div
                        role="alert"
                        className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                      >
                        <i className="ri-error-warning-line text-base" aria-hidden="true" />
                        <span>{errorText}</span>
                      </div>
                    ) : null}

                    <div className="flex items-center justify-between gap-4 pt-1">
                      <span className="text-xs text-[#6B7789]">
                        Direct reply within 24 hours.
                      </span>
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex items-center gap-2 rounded-full bg-[#1A334B] px-7 py-2.5 text-xs font-medium text-white shadow-[0_8px_20px_rgba(26,51,75,0.18)] hover:bg-[#122538] disabled:opacity-60 cursor-pointer transition-colors sm:text-sm"
                      >
                        <i className="ri-send-plane-fill text-sm" aria-hidden="true" />
                        <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Luxury Footer */}
      <footer className="border-t border-[#E5EAF0] bg-[#F7F9FB] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <button
              type="button"
              onClick={scrollToTop}
              className="font-serif text-lg font-medium text-[#161B22] cursor-pointer"
            >
              Luxaura
            </button>
            <p className="mt-1 text-xs text-[#6B7789]">
              © {new Date().getFullYear()} Luxaura Parfums. Crafted for timeless moments.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-5 text-xs text-[#5A6577]">
            <button
              type="button"
              onClick={() => onSelectNav('home')}
              className="hover:text-[#161B22] cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onSelectNav('shop')}
              className="hover:text-[#161B22] cursor-pointer"
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => onSelectNav('best-sellers')}
              className="hover:text-[#161B22] cursor-pointer"
            >
              Best Sellers
            </button>
            <button
              type="button"
              onClick={() => onSelectNav('sale')}
              className="hover:text-[#161B22] cursor-pointer"
            >
              Sale
            </button>
            <button
              type="button"
              onClick={() => onSelectNav('collections')}
              className="hover:text-[#161B22] cursor-pointer"
            >
              Collections
            </button>
          </nav>

          <div className="flex items-center gap-3">
            {PARTNER_CHANNELS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectPartner(p)}
                aria-label={`Luxaura on ${p.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE4ED] bg-white text-[#5A6577] hover:border-[#1A334B] hover:text-[#1A334B] cursor-pointer transition-colors"
              >
                <i className={`${p.iconClass} text-sm`} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Back-to-Top Floating Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1A334B] text-white shadow-[0_10px_28px_rgba(26,51,75,0.28)] hover:bg-[#122538] cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A334B] ${
          showBackToTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <i className="ri-arrow-up-line text-lg" aria-hidden="true" />
      </button>
    </>
  );
}
