import React, { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot field
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '',
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');

  const validate = (): boolean => {
    const newErrors: FieldErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      newErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for edited field
    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === 'submitting') return;

    if (!validate()) {
      return;
    }

    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        setStatus('success');
        setServerMessage('Thank you! Your message has been sent successfully to my Gmail inbox.');
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
          website: '',
        });
      } else if (response.status === 429) {
        setStatus('error');
        setServerMessage(data?.message || 'Rate limit exceeded. Please wait a few minutes before trying again.');
      } else if (response.status === 400 && data?.details) {
        setStatus('error');
        setErrors(data.details);
        setServerMessage('Please review the errors highlighted below.');
      } else {
        setStatus('error');
        setServerMessage(data?.message || 'Could not send your message at this time. Please try again later.');
      }
    } catch {
      setStatus('error');
      setServerMessage('A network error occurred. Please check your connection and try again.');
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      {status === 'success' ? (
        <div className="p-8 rounded-xl bg-[#121216] border border-emerald-500/30 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 mx-auto flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-[#FAFAFA]">Message Sent</h3>
          <p className="text-sm text-[#A1A1AA] leading-relaxed">{serverMessage}</p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-4 px-5 py-2.5 rounded-lg text-xs font-mono font-semibold bg-[#8B5CF6] text-white hover:bg-[#7C3AED] transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-xl bg-[#121216] border border-[#27272A] space-y-5" noValidate>
          {/* Server Error Alert */}
          {status === 'error' && serverMessage && (
            <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs sm:text-sm flex items-start gap-3">
              <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{serverMessage}</span>
            </div>
          )}

          {/* Honeypot field (anti-spam) */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website URL (leave empty)</label>
            <input
              type="text"
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={handleChange}
            />
          </div>

          {/* Name Field */}
          <div className="space-y-1.5">
            <label htmlFor="name" className="block text-xs font-mono text-[#FAFAFA]">
              Name <span className="text-[#8B5CF6]">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={status === 'submitting'}
              placeholder="Your name"
              className={`w-full px-4 py-2.5 rounded-lg bg-[#09090B] border text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] transition-colors ${
                errors.name ? 'border-rose-500/50 focus:ring-rose-500' : 'border-[#27272A]'
              }`}
            />
            {errors.name && <p className="text-xs text-rose-400 font-mono">{errors.name}</p>}
          </div>

          {/* Email Field */}
          <div className="space-y-1.5">
            <label htmlFor="email" className="block text-xs font-mono text-[#FAFAFA]">
              Email Address <span className="text-[#8B5CF6]">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={status === 'submitting'}
              placeholder="you@example.com"
              className={`w-full px-4 py-2.5 rounded-lg bg-[#09090B] border text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] transition-colors ${
                errors.email ? 'border-rose-500/50 focus:ring-rose-500' : 'border-[#27272A]'
              }`}
            />
            {errors.email && <p className="text-xs text-rose-400 font-mono">{errors.email}</p>}
          </div>

          {/* Subject Field */}
          <div className="space-y-1.5">
            <label htmlFor="subject" className="block text-xs font-mono text-[#FAFAFA]">
              Subject <span className="text-[#8B5CF6]">*</span>
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              disabled={status === 'submitting'}
              placeholder="Software opportunity / Project inquiry"
              className={`w-full px-4 py-2.5 rounded-lg bg-[#09090B] border text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] transition-colors ${
                errors.subject ? 'border-rose-500/50 focus:ring-rose-500' : 'border-[#27272A]'
              }`}
            />
            {errors.subject && <p className="text-xs text-rose-400 font-mono">{errors.subject}</p>}
          </div>

          {/* Message Field */}
          <div className="space-y-1.5">
            <label htmlFor="message" className="block text-xs font-mono text-[#FAFAFA]">
              Message <span className="text-[#8B5CF6]">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              disabled={status === 'submitting'}
              placeholder="Write your message here..."
              className={`w-full px-4 py-2.5 rounded-lg bg-[#09090B] border text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] transition-colors resize-y ${
                errors.message ? 'border-rose-500/50 focus:ring-rose-500' : 'border-[#27272A]'
              }`}
            />
            {errors.message && <p className="text-xs text-rose-400 font-mono">{errors.message}</p>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full py-3 px-6 rounded-lg text-sm font-semibold bg-[#8B5CF6] text-white hover:bg-[#7C3AED] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#121216] focus:ring-[#8B5CF6]"
          >
            {status === 'submitting' ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Sending message...</span>
              </>
            ) : (
              <span>Send Message</span>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
