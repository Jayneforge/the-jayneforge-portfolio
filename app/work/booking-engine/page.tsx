import Link from 'next/link';

export default function BookingEngineCaseStudy() {
  return (
    <article className="w-full max-w-4xl mx-auto px-6 py-12 md:py-20 space-y-12 animate-fade-in">
      <div className="space-y-4">
        <Link href="/" className="text-sm font-medium tracking-wide text-bronze hover:underline flex items-center space-x-1">
          <span>&larr; Back to Home</span>
        </Link>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-espresso leading-tight">
          Automating the Intake Pipeline: A Production-Ready Lead Engine
        </h1>
        <p className="text-xl md:text-2xl font-light text-espresso/80">
          How I leveraged self-hosted automation to capture, filter, and route client bookings in real-time while cutting operational costs.
        </p>
      </div>

      <div className="border-t border-b border-latte/40 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
        <div>
          <span className="block text-espresso/50 uppercase tracking-widest text-xs">Role</span>
          <span className="font-medium text-espresso">Automation Architect</span>
        </div>
        <div>
          <span className="block text-espresso/50 uppercase tracking-widest text-xs">Tools Used</span>
          <span className="font-medium text-espresso">n8n, Airtable, Telegram API</span>
        </div>
        <div>
          <span className="block text-espresso/50 uppercase tracking-widest text-xs">Infrastructure</span>
          <span className="font-medium text-espresso">Self-Hosted VPS</span>
        </div>
        <div>
          <span className="block text-espresso/50 uppercase tracking-widest text-xs">Core Benefit</span>
          <span className="font-medium text-espresso">90%+ Cost Cut</span>
        </div>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-espresso">1. The Challenge</h2>
        <p className="text-espresso/80 font-light leading-relaxed text-lg">
          Small businesses often lose potential clients due to slow response times or disjointed inquiry tracking. Manually qualifying and sorting email and social media inquiries creates a major operational bottleneck. However, building a custom pipeline using closed mainstream services introduces high per-execution task costs. The goal was to deploy a custom-tailored, zero-latency system with zero subscription bloat.
        </p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-espresso">2. System Architecture</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border border-latte/30">
            <thead>
              <tr className="bg-latte/10 text-espresso uppercase text-xs tracking-wider border-b border-latte/30">
                <th className="p-4 font-semibold">Phase</th>
                <th className="p-4 font-semibold">Component</th>
                <th className="p-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-latte/20 font-light text-espresso/90">
              <tr>
                <td className="p-4 font-medium text-espresso">1. Intake</td>
                <td className="p-4">Forms & Social Webhooks</td>
                <td className="p-4">Captures lead goals, budgets, and social engagements.</td>
              </tr>
              <tr className="bg-latte/5">
                <td className="p-4 font-medium text-espresso">2. Filtering</td>
                <td className="p-4">n8n Logic Nodes</td>
                <td className="p-4">Instantly separates general casual noise from direct business inquiries.</td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-espresso">3. Database</td>
                <td className="p-4">Airtable Relational DB</td>
                <td className="p-4">Stores qualified leads into a single clean sales CRM; comments go to a log.</td>
              </tr>
              <tr className="bg-latte/5">
                <td className="p-4 font-medium text-espresso">4. Alerts</td>
                <td className="p-4">Telegram & Email APIs</td>
                <td className="p-4">Instantly dispatches structured notifications to the owner&apos;s phone.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-espresso">3. The Technical Deep Dive</h2>
        <ul className="space-y-4 list-disc list-inside text-espresso/80 font-light leading-relaxed text-lg pl-2">
          <li>
            <strong className="font-semibold text-espresso">Intelligent Intent Filtration:</strong> Designed custom logical routing scripts in n8n to analyze incoming webhook payloads. By parsing text structure and formatting, the system identifies real prospects while silencing regular social chatter.
          </li>
          <li>
            <strong className="font-semibold text-espresso">VPS Self-Hosting:</strong> Hosted the n8n logic engine on a personal Virtual Private Server (VPS). This eliminated per-task execution costs, ensuring infinite scale for a fixed running cost of just dollars a month.
          </li>
          <li>
            <strong className="font-semibold text-espresso">No-Code DB Backplane:</strong> Configured Airtable with clear database schemas, mapping relations and tracking progress without paying expensive legacy enterprise CRM licenses.
          </li>
        </ul>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-espresso">4. Measured Results</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-latte/15 rounded-lg border border-latte/30">
            <span className="block text-4xl font-bold text-bronze">90%+</span>
            <span className="block text-sm text-espresso/70 mt-2">Operational Cost Reduction compared to mainstream subscription models</span>
          </div>
          <div className="p-6 bg-latte/15 rounded-lg border border-latte/30">
            <span className="block text-4xl font-bold text-bronze">95%</span>
            <span className="block text-sm text-espresso/70 mt-2">Reduction in Notification Fatigue by filtering out casual comments</span>
          </div>
          <div className="p-6 bg-latte/15 rounded-lg border border-latte/30">
            <span className="block text-4xl font-bold text-bronze">&lt; 3s</span>
            <span className="block text-sm text-espresso/70 mt-2">Lead Qualification & Owner Routing Processing Latency</span>
          </div>
        </div>
      </section>
    </article>
  );
}