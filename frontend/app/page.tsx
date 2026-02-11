import Link from "next/link";
import { CheckCircle, Layout, ShieldCheck, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 selection:bg-blue-500/30">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center px-6 py-32 text-center overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-blue-500 opacity-20 blur-[100px]"></div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent mb-6 animate-in slide-in-from-bottom-4 fade-in duration-700">
          Master Your Workflow <br /> with Task Board
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-neutral-400 mb-10 animate-in slide-in-from-bottom-8 fade-in duration-700 delay-150">
          The minimal, lightning-fast task management app designed to keep you focused. Organize, track, and complete your goals effortlessly.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom-12 fade-in duration-700 delay-300">
          <Link
            href="/signup"
            className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            Get Started via Signup
          </Link>
          <Link
            href="/login"
            className="px-8 py-4 bg-neutral-800 text-white font-semibold rounded-full border border-neutral-700 hover:bg-neutral-700 transition-colors"
          >
            Login to Account
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Zap className="w-6 h-6 text-yellow-400" />}
            title="Lightning Fast"
            description="Built for speed. No bloat, just the tools you need to get things done quickly."
          />
          <FeatureCard
            icon={<Layout className="w-6 h-6 text-blue-400" />}
            title="Intuitive Design"
            description="A clean, distraction-free interface that helps you focus on what matters most."
          />
          <FeatureCard
            icon={<ShieldCheck className="w-6 h-6 text-green-400" />}
            title="Secure & Reliable"
            description="Your data is safe with us. encrypted and stored securely in the cloud."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-neutral-500 text-sm border-t border-neutral-800">
        <p>© {new Date().getFullYear()} Task Board. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-colors">
      <div className="w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-neutral-400 leading-relaxed">{description}</p>
    </div>
  );
}
