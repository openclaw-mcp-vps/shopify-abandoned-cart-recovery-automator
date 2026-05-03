export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Shopify Cart Recovery
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-recover abandoned carts<br />
          <span className="text-[#58a6ff]">with smart timing</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Personalized recovery emails sent at the exact moment your customers are most likely to buy — powered by behavior analysis and A/B tested offers.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Recovering Revenue — $19/mo
        </a>
        <p className="mt-3 text-xs text-[#8b949e]">No credit card required to start. Cancel anytime.</p>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[
            ["18%", "Avg. recovery rate"],
            ["3x", "ROI in first month"],
            ["5 min", "Setup time"]
          ].map(([stat, label]) => (
            <div key={label} className="bg-[#161b22] rounded-xl p-4 border border-[#30363d]">
              <div className="text-2xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to recover lost revenue</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Shopify webhook integration",
              "Behavior-based send timing",
              "A/B tested subject lines",
              "Automated discount offers",
              "Real-time recovery dashboard",
              "Unlimited recovery emails"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            [
              "How does CartRevive connect to my Shopify store?",
              "You install our app and we register a webhook with Shopify in under 5 minutes. No code required — we handle all the integration automatically."
            ],
            [
              "How does smart timing work?",
              "We analyze each customer's browsing and purchase history to predict the optimal window to send a recovery email, dramatically improving open and conversion rates."
            ],
            [
              "Can I cancel anytime?",
              "Yes. There are no long-term contracts. Cancel your subscription at any time from your dashboard and you won't be charged again."
            ]
          ].map(([q, a]) => (
            <div key={q as string} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
