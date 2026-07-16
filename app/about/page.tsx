export default function About() {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-12 md:py-20 space-y-16">
      <section className="space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-espresso">
          The Intersection of Logic, Automation, and Strategy
        </h1>
        <p className="text-xl md:text-2xl font-light text-espresso/80 leading-relaxed max-w-3xl">
          I bridge the gap between user experience and complex, self-hosted system pipelines. I don&apos;t just assemble workflows—I map out entire business operations to isolate and solve core procedural issues.
        </p>
      </section>

      {/* Philosophy Section */}
      <section className="space-y-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-espresso border-b border-latte/30 pb-3">
          Methodology: How I Work
        </h2>
        <div className="space-y-12">
          
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-bronze">Phase 1: Deep-Dive Discovery & Diagnosis</h3>
            <p className="text-espresso/80 font-light leading-relaxed text-lg">
              I believe in deep listening. Before proposing any technical stack or building nodes, I study your company&apos;s processes, talking directly with your team to diagnose the true operational bottleneck instead of addressing surface-level pain points.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-bronze">Phase 2: System Mapping & ROI Analysis</h3>
            <p className="text-espresso/80 font-light leading-relaxed text-lg">
              With a clear understanding of the challenge, I map the logical data path. I identify exactly where automated checks can save manual data-entry time and how we can achieve a near-zero subscription cost footprint.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-bronze">Phase 3: Robust Automation Engineering</h3>
            <p className="text-espresso/80 font-light leading-relaxed text-lg">
              I construct resilient and modular workflows using self-hosted automation servers. Error tracking nodes are built directly into the process to handle external API rate limits or connection dropouts without losing critical data.
            </p>
          </div>

        </div>
      </section>

      {/* Tools & Certifications */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-espresso">Verified Capabilities</h3>
          <ul className="space-y-2 font-light text-espresso/80 list-disc list-inside">
            <li>AI Agent Development (Microsoft Foundry Framework)</li>
            <li>Technical Project Management Principles</li>
            <li>Advanced Generative AI Workflow Design</li>
          </ul>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-espresso">Technical Stack</h3>
          <p className="text-espresso/80 font-light leading-relaxed">
            n8n (Self-Hosted), Airtable, Node.js/JS, Python, GitHub, Figma, Vercel, Telegram API, and OpenAI/Anthropic APIs.
          </p>
        </div>
      </section>
    </div>
  );
}