'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label htmlFor="name" className="block text-sm tracking-widest text-white/60 mb-3">
          NAME
        </label>
        <input
          type="text"
          id="name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder-white/30 focus:border-white/60 focus:outline-none transition-colors tracking-wide"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm tracking-widest text-white/60 mb-3">
          EMAIL
        </label>
        <input
          type="email"
          id="email"
          required
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder-white/30 focus:border-white/60 focus:outline-none transition-colors tracking-wide"
          placeholder="your@email.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm tracking-widest text-white/60 mb-3">
          MESSAGE
        </label>
        <textarea
          id="message"
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={6}
          className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder-white/30 focus:border-white/60 focus:outline-none transition-colors tracking-wide resize-none"
          placeholder="Tell us about your project"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full md:w-auto px-12 py-4 border border-white/20 text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? 'SENDING...' : status === 'success' ? 'SENT!' : status === 'error' ? 'ERROR' : 'SEND MESSAGE'}
      </button>

      {status === 'success' && (
        <p className="text-white/60 text-sm tracking-wide">Thank you for your message. We will be in touch soon.</p>
      )}

      {status === 'error' && (
        <p className="text-red-400 text-sm tracking-wide">There was an error sending your message. Please try again.</p>
      )}
    </form>
  );
}
