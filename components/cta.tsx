'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function CTA() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/book-demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitMessage('Thank you for your interest! We\'ll review your beta access request and get back to you soon.');
        e.currentTarget.reset();
      } else {
        setSubmitMessage(result.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setSubmitMessage('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="cta" className="px-6 py-20">
      <motion.div
        className="mx-auto max-w-5xl rounded-[2.5rem] border border-cyan-400/20 bg-slate-900/80 p-10 text-center shadow-2xl shadow-cyan-500/10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        <motion.p
          className="text-sm uppercase tracking-[0.35em] text-cyan-300"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Beta Early Access
        </motion.p>
        <motion.h2
          className="mt-4 text-3xl font-semibold text-white sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Join the Trino Beta Program
        </motion.h2>
        <motion.p
          className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Be among the first to experience managed Trino clusters. Get early access to our beta platform and shape the future of SQL analytics.
        </motion.p>
        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-4 w-full max-w-md">
              <motion.input
                type="text"
                name="name"
                placeholder="Your name"
                required
                className="flex-1 rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all duration-300"
                whileFocus={{
                  scale: 1.02,
                  boxShadow: "0 0 0 3px rgba(6, 182, 212, 0.1)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
              <motion.input
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                className="flex-1 rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all duration-300"
                whileFocus={{
                  scale: 1.02,
                  boxShadow: "0 0 0 3px rgba(6, 182, 212, 0.1)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              />
            </div>
            <motion.textarea
              name="message"
              placeholder="Tell us about your use case (optional)"
              rows={3}
              className="w-full max-w-md rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder-slate-400 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 resize-none transition-all duration-300"
              whileFocus={{
                scale: 1.02,
                boxShadow: "0 0 0 3px rgba(6, 182, 212, 0.1)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 hover:bg-cyan-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 25px -5px rgba(6, 182, 212, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              {isSubmitting ? 'Submitting...' : 'Request Beta Access'}
            </motion.button>
            {submitMessage && (
              <motion.p
                className={`text-sm ${submitMessage.includes('Thank you') ? 'text-green-400' : 'text-red-400'}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {submitMessage}
              </motion.p>
            )}
          </form>
          <motion.div
            className="mt-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <a href="#features" className="text-sm font-semibold text-slate-200 hover:text-white transition-colors">
              Learn more about features
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
