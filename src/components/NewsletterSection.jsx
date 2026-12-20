import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { LUXURY_EASE, RevealLine } from './RevealText';
import { useReducedMotionSafe } from '../hooks/useReducedMotionSafe';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'error' | 'submitted'
  const reduced = useReducedMotionSafe();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }
    setStatus('submitted');
  };

  return (
    <section className="relative overflow-x-clip border-t border-champagne/30 bg-lavender/45 py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-8">
        <RevealLine>
          <p className="editorial-label small-caps text-aged-gold">09 / Private Correspondence</p>
        </RevealLine>

        <h2 className="display-section mt-4 font-display font-light text-plum">
          <RevealLine delay={0.08}>
            <span>
              Letters of <span className="italic">Elegance.</span>
            </span>
          </RevealLine>
        </h2>

        <p className="mx-auto mt-5 max-w-lg font-sans text-[16px] font-light leading-relaxed text-plum/85">
          Be the first to discover new collections, exclusive creations, and stories from the world
          of AURELLE.
        </p>

        <div className="mt-10" aria-live="polite">
          <AnimatePresence mode="wait">
            {status === 'submitted' ? (
              <motion.div
                key="confirmed"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: LUXURY_EASE }}
                className="mx-auto inline-flex items-center gap-3 border-b border-champagne pb-3 font-display text-xl italic text-plum sm:text-2xl"
              >
                <Check className="h-4 w-4 text-aged-gold" strokeWidth={1.6} />
                <span>You are inscribed for our next atelier dispatch.</span>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                noValidate
                className="mx-auto max-w-md"
              >
                <div className="flex items-center border-b border-plum/45 pb-1 transition-colors focus-within:border-plum">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Your email address"
                    className="min-h-[48px] w-full min-w-0 bg-transparent pr-3 font-sans text-[16px] font-light text-plum placeholder:text-plum/50 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to Letters of Elegance"
                    className="flex h-11 w-11 shrink-0 items-center justify-center text-plum transition-transform duration-300 hover:translate-x-1 hover:text-aged-gold"
                  >
                    <ArrowRight className="h-5 w-5" strokeWidth={1.35} />
                  </button>
                </div>

                {status === 'error' && (
                  <p className="mt-2.5 text-left font-sans text-[13px] text-plum">
                    Please enter a valid email address to receive our dispatches.
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
