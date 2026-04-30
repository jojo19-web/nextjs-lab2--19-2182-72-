'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const initialForm: FormData = {
  name: '',
  email: '',
  message: '',
};

function validate(form: FormData) {
  const errors: Partial<Record<keyof FormData, string>> = {};
  if (!form.name.trim()) errors.name = 'Name is required.';
  if (!form.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!form.message.trim()) errors.message = 'Message is required.';
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof FormData) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [field]: event.target.value });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate(form);
    setErrors(validation);

    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
      setForm(initialForm);
    }
  };

  return (
    <section id="contact" className="space-y-8 rounded-[2rem] border border-slate-200/80 bg-white/90 p-8 transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-950/80 sm:p-10">
      <div className="space-y-4">
        <p className="text-sm uppercase tracking-[0.28em] text-cyan-600 dark:text-cyan-300">Get in Touch</p>
        <h2 className="text-3xl font-semibold text-slate-950 sm:text-4xl dark:text-slate-100">Send a message and let&apos;s build something great together.</h2>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <form onSubmit={handleSubmit} className="space-y-6 rounded-[2rem] border border-slate-200/80 bg-slate-50 p-6 sm:p-8 transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-950/90">
          {submitted && (
            <div className="rounded-2xl bg-cyan-500/10 p-4 text-sm text-cyan-700 dark:text-cyan-200">
              Thanks! Your message has been received. I&apos;ll respond as soon as possible.
            </div>
          )}
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-slate-900 dark:text-slate-200">
              Name
            </label>
            <input
              id="name"
              value={form.name}
              onChange={handleChange('name')}
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-300/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              placeholder="Your full name"
            />
            {errors.name ? <p className="text-sm text-rose-500">{errors.name}</p> : null}
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-900 dark:text-slate-200">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-300/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              placeholder="jonathanmarl.echeche-19@cpu.edu.ph"
            />
            {errors.email ? <p className="text-sm text-rose-500">{errors.email}</p> : null}
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-slate-900 dark:text-slate-200">
              Message
            </label>
            <textarea
              id="message"
              value={form.message}
              onChange={handleChange('message')}
              rows={6}
              className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-950 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-300/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              placeholder="Tell me about your project or question"
            />
            {errors.message ? <p className="text-sm text-rose-500">{errors.message}</p> : null}
          </div>
          <Button type="submit">Send Message</Button>
        </form>

        <div className="rounded-[2rem] border border-slate-200/80 bg-slate-50 p-8 text-slate-800 shadow-glow transition-colors duration-300 dark:border-slate-800/90 dark:bg-slate-950 dark:text-slate-300">
          <h3 className="text-xl font-semibold text-slate-950 dark:text-slate-100">Contact Information</h3>
          <p className="mt-4 leading-7 text-slate-700 dark:text-slate-400">
            Feel free to reach out for project inquiries, collaborations, or questions. I&apos;m always open to new opportunities and ideas.
          </p>
          <div className="mt-8 space-y-4 text-sm text-slate-700 dark:text-slate-300">
            <div>
              <p className="font-semibold text-slate-950 dark:text-slate-100">Email</p>
              <p>jonathanmarl.echeche-19@cpu.edu.ph</p>
            </div>
            <div>
              <p className="font-semibold text-slate-950 dark:text-slate-100">Location</p>
              <p>Remote / Anywhere</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

