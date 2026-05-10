"use client";

import { ShoppingBag, Users, Zap, ShieldCheck, BarChart3, Target, CheckCircle2, ArrowRight, Star, TrendingUp, Clock, DollarSign } from "lucide-react";

// NavBar
function NavBar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#2d2755] bg-[#0c0a1d]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#f59e0b] to-[#ec4899] flex items-center justify-center">
            <Target className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-[#fafafa]">CreatorBounty</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#campaigns" className="text-[#a5a3c0] hover:text-[#fafafa] transition-colors text-sm font-medium">Campaigns</a>
          <a href="#for-brands" className="text-[#a5a3c0] hover:text-[#fafafa] transition-colors text-sm font-medium">For Brands</a>
          <a href="#pricing" className="text-[#a5a3c0] hover:text-[#fafafa] transition-colors text-sm font-medium">Pricing</a>
          <a href="#" className="text-[#a5a3c0] hover:text-[#fafafa] transition-colors text-sm font-medium">Login</a>
        </div>
        <a href="#" className="bg-[#f59e0b] hover:bg-[#d97706] text-[#0c0a1d] font-semibold px-5 py-2.5 rounded-lg text-sm transition-colors">
          Join Free
        </a>
      </div>
    </nav>
  );
}

// Hero Section
function Hero() {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-[#1a1730] border border-[#2d2755] rounded-full px-4 py-1.5 mb-8">
          <Zap className="w-4 h-4 text-[#f59e0b]" />
          <span className="text-[#a5a3c0] text-sm">AI-powered creator matching</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-[#fafafa] mb-6 leading-tight">
          Where brands find creators.<br />
          <span className="text-[#f59e0b]">And creators get paid.</span>
        </h1>
        <p className="text-[#a5a3c0] text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Stop cold-emailing. Start closing deals. CreatorBounty connects you with verified brands and creators through intelligent matching.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#campaigns" className="bg-[#f59e0b] hover:bg-[#d97706] text-[#0c0a1d] font-bold px-8 py-4 rounded-xl text-lg transition-colors flex items-center justify-center gap-2">
            Browse Campaigns <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#for-brands" className="border border-[#2d2755] hover:border-[#f59e0b] text-[#fafafa] font-semibold px-8 py-4 rounded-xl text-lg transition-colors">
            Post a Campaign
          </a>
        </div>
      </div>
    </section>
  );
}

// Campaign Preview Card
function CampaignCard() {
  return (
    <div className="bg-[#1a1730] border border-[#2d2755] rounded-2xl p-6 max-w-sm hover:border-[#f59e0b] transition-colors cursor-pointer group">
      <div className="flex items-center gap-4 mb-5">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f59e0b] to-[#ec4899] flex items-center justify-center text-white font-bold text-lg">
          N
        </div>
        <div>
          <h3 className="text-[#fafafa] font-semibold">NovaSkin</h3>
          <p className="text-[#a5a3c0] text-sm">Skincare Brand</p>
        </div>
        <div className="ml-auto">
          <span className="bg-[#f59e0b]/10 text-[#f59e0b] text-xs font-bold px-3 py-1 rounded-full">$2,500</span>
        </div>
      </div>
      <h4 className="text-[#fafafa] font-bold text-lg mb-2">Instagram Reel + Story Campaign</h4>
      <p className="text-[#a5a3c0] text-sm mb-5">3 reels (15-30s) + 5 story posts. Must showcase morning routine. Beauty niche preferred.</p>
      <div className="flex flex-wrap gap-2 mb-5">
        <span className="bg-[#2d2755] text-[#a5a3c0] text-xs px-3 py-1 rounded-full">Instagram</span>
        <span className="bg-[#2d2755] text-[#a5a3c0] text-xs px-3 py-1 rounded-full">Beauty</span>
        <span className="bg-[#2d2755] text-[#a5a3c0] text-xs px-3 py-1 rounded-full">10K+ followers</span>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-[#2d2755]">
        <div className="flex items-center gap-2 text-[#a5a3c0] text-sm">
          <Clock className="w-4 h-4" />
          <span>5 days left</span>
        </div>
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-[#ec4899]" />
          <span className="text-[#ec4899] font-semibold text-sm">47 applicants</span>
        </div>
      </div>
      <div className="mt-4 bg-[#f59e0b]/10 text-[#f59e0b] text-sm font-semibold px-4 py-2.5 rounded-lg text-center group-hover:bg-[#f59e0b] group-hover:text-[#0c0a1d] transition-colors">
        Submit Pitch
      </div>
    </div>
  );
}

function CampaignPreview() {
  return (
    <section id="campaigns" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#fafafa] mb-4">Live Campaign Gallery</h2>
          <p className="text-[#a5a3c0] max-w-xl mx-auto">Real campaigns from verified brands. New opportunities posted daily.</p>
        </div>
        <div className="flex justify-center">
          <CampaignCard />
        </div>
      </div>
    </section>
  );
}

// Features Grid
const features = [
  { icon: ShoppingBag, title: "Campaign Marketplace", desc: "Browse hundreds of brand campaigns filtered by niche, budget, and deliverable type." },
  { icon: Zap, title: "AI Creator Match", desc: "Our algorithm analyzes your audience, style, and niche to match you with ideal campaigns." },
  { icon: Target, title: "Smart Pitches", desc: "Submit personalized pitches that highlight why you're the perfect fit for each campaign." },
  { icon: ShieldCheck, title: "Brand Verification", desc: "Every brand is verified. No scams, no fake budgets, no wasted pitches." },
  { icon: DollarSign, title: "Escrow Payment Protection", desc: "Funds are held securely until deliverables are approved. You get paid, guaranteed." },
  { icon: BarChart3, title: "Campaign Analytics", desc: "Track views, engagement, and earnings across all your campaigns in one dashboard." },
];

function Features() {
  return (
    <section id="for-brands" className="py-20 px-6 border-t border-[#2d2755]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#fafafa] mb-4">Everything you need to scale</h2>
          <p className="text-[#a5a3c0] max-w-xl mx-auto">From discovery to payment, CreatorBounty handles the entire workflow.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className="bg-[#1a1730] border border-[#2d2755] rounded-2xl p-6 hover:border-[#f59e0b]/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#f59e0b]/10 flex items-center justify-center mb-4">
                <f.icon className="w-6 h-6 text-[#f59e0b]" />
              </div>
              <h3 className="text-[#fafafa] font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-[#a5a3c0] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// How It Works
const steps = [
  { num: "01", title: "Brand Posts Brief", desc: "Brands submit campaign details: budget, deliverables, deadlines, and requirements." },
  { num: "02", title: "Creators Pitch", desc: "Browse campaigns and submit personalized pitches with your content ideas and rates." },
  { num: "03", title: "AI Matches", desc: "Our AI analyzes niche, audience, and style to surface the best creator-brand pairings." },
  { num: "04", title: "Deal Done", desc: "Agree on terms, escrow holds payment, creator delivers, brand approves, funds release." },
];

function HowItWorks() {
  return (
    <section className="py-20 px-6 bg-[#1a1730]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#fafafa] mb-4">How it works</h2>
          <p className="text-[#a5a3c0]">From pitch to payment in four steps.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={i} className="relative text-center p-6">
              <div className="text-5xl font-extrabold text-[#f59e0b]/20 mb-4">{s.num}</div>
              <h3 className="text-[#fafafa] font-bold text-lg mb-2">{s.title}</h3>
              <p className="text-[#a5a3c0] text-sm">{s.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 right-0 translate-x-1/2">
                  <ArrowRight className="w-5 h-5 text-[#2d2755]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Stats Bar
const stats = [
  { value: "2,840+", label: "Campaigns Posted" },
  { value: "$4.2M", label: "Total Paid Out" },
  { value: "$1,480", label: "Avg Deal Size" },
];

function StatsBar() {
  return (
    <section className="py-16 px-6 border-y border-[#2d2755]">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">
        {stats.map((s, i) => (
          <div key={i}>
            <div className="text-4xl md:text-5xl font-extrabold text-[#f59e0b] mb-2">{s.value}</div>
            <div className="text-[#a5a3c0] text-sm uppercase tracking-wider">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Testimonials
const testimonials = [
  { name: "Maya Chen", handle: "@mayacreates", avatar: "MC", quote: "I made $8,000 in my first month on CreatorBounty. The AI matching actually works — my pitches hit brands that actually need my content style.", niche: "Lifestyle Creator · 180K followers" },
  { name: "Jake Torres", handle: "@jakereels", avatar: "JT", quote: "As a brand manager, finding micro-influencers used to take weeks. Now I post a brief and get matched with 50 relevant creators in hours.", niche: "Brand Manager · NovaSkin" },
  { name: "Priya Sharma", handle: "@priyavibes", avatar: "PS", quote: "The escrow feature alone is worth it. No more chasing payments. The moment deliverables are approved, money hits my account.", niche: "Fashion Creator · 95K followers" },
  { name: "Alex Kim", handle: "@alexbuilds", avatar: "AK", quote: "I'm a tech reviewer with a niche audience. CreatorBounty matched me with a SaaS brand that I've actually used and loved. Authentic integrations, happy followers.", niche: "Tech Creator · 42K followers" },
];

function Testimonials() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#fafafa] mb-4">Loved by creators and brands</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className={`bg-[#1a1730] border border-[#2d2755] rounded-2xl p-6 ${i === 1 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#f59e0b] to-[#ec4899] flex items-center justify-center text-white font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <div className="text-[#fafafa] font-semibold">{t.name}</div>
                  <div className="text-[#a5a3c0] text-xs">{t.handle}</div>
                </div>
                <div className="ml-auto flex gap-1">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 text-[#f59e0b] fill-[#f59e0b]" />)}
                </div>
              </div>
              <p className="text-[#fafafa] text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
              <p className="text-[#a5a3c0] text-xs">{t.niche}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Pricing
const plans = [
  {
    name: "Free for Creators",
    price: "$0",
    period: "forever",
    desc: "Everything a creator needs to get started.",
    features: ["Browse all campaigns", "Submit unlimited pitches", "AI creator matching", "Escrow payment protection", "Basic analytics"],
    cta: "Join Free",
    highlight: false,
  },
  {
    name: "Brand Starter",
    price: "$99",
    period: "/month",
    desc: "Perfect for small brands testing creator partnerships.",
    features: ["5 campaigns/month", "AI creator matching", "Brand verification badge", "Basic analytics", "Email support"],
    cta: "Start Trial",
    highlight: true,
  },
  {
    name: "Brand Pro",
    price: "$249",
    period: "/month",
    desc: "For brands serious about scaling creator campaigns.",
    features: ["Unlimited campaigns", "Priority AI matching", "Dedicated account manager", "Advanced analytics", "White-label reports", "API access"],
    cta: "Go Pro",
    highlight: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-20 px-6 bg-[#1a1730]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#fafafa] mb-4">Simple, transparent pricing</h2>
          <p className="text-[#a5a3c0]">Creators always free. Brands pay for campaigns, not per hire.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <div key={i} className={`rounded-2xl p-8 border ${p.highlight ? 'bg-[#0c0a1d] border-[#f59e0b] ring-1 ring-[#f59e0b]/20' : 'bg-[#0c0a1d] border-[#2d2755]'}`}>
              {p.highlight && <div className="text-[#f59e0b] text-xs font-bold uppercase tracking-wider mb-3">Most Popular</div>}
              <h3 className="text-[#fafafa] font-bold text-xl mb-2">{p.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-extrabold text-[#fafafa]">{p.price}</span>
                <span className="text-[#a5a3c0] text-sm">{p.period}</span>
              </div>
              <p className="text-[#a5a3c0] text-sm mb-6">{p.desc}</p>
              <ul className="space-y-3 mb-8">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-[#fafafa] text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#10b981] flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#" className={`block text-center font-bold px-6 py-3 rounded-xl transition-colors ${p.highlight ? 'bg-[#f59e0b] hover:bg-[#d97706] text-[#0c0a1d]' : 'border border-[#2d2755] hover:border-[#f59e0b] text-[#fafafa]'}`}>
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTA() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <TrendingUp className="w-12 h-12 text-[#f59e0b] mx-auto mb-6" />
        <h2 className="text-3xl md:text-5xl font-extrabold text-[#fafafa] mb-6">Ready to start earning?</h2>
        <p className="text-[#a5a3c0] text-lg mb-10">Join thousands of creators already getting paid on CreatorBounty. Free forever, no commission on your earnings.</p>
        <a href="#" className="inline-block bg-[#f59e0b] hover:bg-[#d97706] text-[#0c0a1d] font-bold px-10 py-4 rounded-xl text-lg transition-colors">
          Get Started Free
        </a>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="border-t border-[#2d2755] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#f59e0b] to-[#ec4899] flex items-center justify-center">
              <Target className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#fafafa]">CreatorBounty</span>
          </div>
          <div className="flex flex-wrap gap-6 text-[#a5a3c0] text-sm">
            <a href="#" className="hover:text-[#fafafa] transition-colors">About</a>
            <a href="#" className="hover:text-[#fafafa] transition-colors">Campaigns</a>
            <a href="#" className="hover:text-[#fafafa] transition-colors">Pricing</a>
            <a href="#" className="hover:text-[#fafafa] transition-colors">Blog</a>
            <a href="#" className="hover:text-[#fafafa] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#fafafa] transition-colors">Terms</a>
          </div>
          <p className="text-[#a5a3c0] text-sm">&copy; 2026 CreatorBounty. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen">
      <NavBar />
      <Hero />
      <CampaignPreview />
      <Features />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}