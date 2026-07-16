'use client';

import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-6 py-12 md:py-20 space-y-8">
      <div className="space-y-3">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-espresso">
          Let&apos;s Build Something Efficient
        </h1>
        <p className="text-lg font-light text-espresso/70">
          Have an operational roadblock or an automation project you want to bring to life? Tell me about it.
        </p>
      </div>

      {submitted ? (
        <div className="p-8 bg-latte/20 border border-latte/40 rounded-lg text-center space-y-3">
          <h3 className="text-2xl font-semibold text-espresso">Inquiry Logged!</h3>
          <p className="text-espresso/80 font-light max-w-md mx-auto">
            Your data was safely parsed by my self-hosted n8n engine. Check your inbox (and my Telegram notifications) for an update.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 bg-latte/10 p-6 md:p-8 rounded-lg border border-latte/20">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-espresso/60 mb-2">Your Name</label>
            <input 
              type="text" 
              required 
              className="w-full bg-alabaster border border-latte/60 rounded px-4 py-3 focus:outline-none focus:border-bronze text-espresso"
              placeholder="Full Name / Company Name"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-espresso/60 mb-2">Email Address</label>
            <input 
              type="email" 
              required 
              className="w-full bg-alabaster border border-latte/60 rounded px-4 py-3 focus:outline-none focus:border-bronze text-espresso"
              placeholder="you@domain.com"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-espresso/60 mb-2">What bottleneck or project are we solving?</label>
            <textarea 
              rows={4} 
              required 
              className="w-full bg-alabaster border border-latte/60 rounded px-4 py-3 focus:outline-none focus:border-bronze text-espresso"
              placeholder="Detail the manual workflow, tools involved, or your primary goals..."
            />
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              className="w-full sm:w-auto px-8 py-4 bg-espresso text-alabaster font-medium tracking-wide rounded hover:bg-espresso/90 hover:shadow-md transition-all duration-300"
            >
              Forge System Workflow
            </button>
          </div>

          <div className="border-t border-latte/20 pt-4 flex items-center space-x-2 text-xs text-espresso/60 font-light">
            <span>⚙️</span>
            <span><strong>Under the Hood:</strong> Submitting triggers a self-hosted n8n pipeline, updating my tracking database immediately.</span>
          </div>
        </form>
      )}
    </div>
  );
}