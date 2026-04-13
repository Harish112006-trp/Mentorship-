import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Users, Star, Shield, Zap } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { Link } from "react-router-dom";

export function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white">
              <Zap className="h-5 w-5 fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight">MentorConnect</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">Features</a>
            <Link to="/explore" className="text-sm font-medium text-zinc-600 hover:text-zinc-900">Browse Mentors</Link>
            <Link to="/auth" className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-zinc-800 active:scale-95">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-[10%] left-[10%] h-[500px] w-[500px] rounded-full bg-zinc-100 blur-[120px]" />
          <div className="absolute top-[20%] right-[10%] h-[400px] w-[400px] rounded-full bg-zinc-50 blur-[100px]" />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 shadow-sm">
              The Future of Mentorship
            </span>
            <h1 className="mt-8 text-5xl font-bold tracking-tight text-zinc-900 sm:text-7xl">
              Unlock Your Potential with <span className="text-zinc-500">Expert Guidance</span>
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-zinc-600">
              Connect with industry leaders and experienced professionals who are dedicated to your growth. 
              Personalized mentorship tailored to your career goals.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/auth" className="group flex items-center gap-2 rounded-full bg-zinc-900 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-zinc-800 active:scale-95">
                Find a Mentor
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/auth" className="rounded-full border border-zinc-200 bg-white px-8 py-4 text-lg font-semibold text-zinc-900 transition-all hover:bg-zinc-50 active:scale-95">
                Become a Mentor
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-24 grid w-full max-w-5xl grid-cols-2 gap-8 border-y border-zinc-200 py-12 md:grid-cols-4"
        >
          <StatItem label="Active Mentors" value="2,500+" />
          <StatItem label="Mentees Helped" value="10k+" />
          <StatItem label="Success Rate" value="94%" />
          <StatItem label="Avg. Rating" value="4.9/5" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">Everything you need to grow</h2>
            <p className="mt-4 text-lg text-zinc-600">A complete platform designed for meaningful connections.</p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <FeatureCard 
              icon={<Users className="h-6 w-6" />}
              title="Smart Matching"
              description="Our AI-powered algorithm connects you with mentors who align with your specific goals and interests."
            />
            <FeatureCard 
              icon={<Star className="h-6 w-6" />}
              title="Verified Experts"
              description="Every mentor on our platform undergoes a rigorous verification process to ensure quality guidance."
            />
            <FeatureCard 
              icon={<Shield className="h-6 w-6" />}
              title="Secure Platform"
              description="Your privacy and data security are our top priorities. Communicate and share with confidence."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold text-zinc-900">{value}</div>
      <div className="mt-1 text-sm font-medium text-zinc-500 uppercase tracking-wide">{label}</div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group rounded-3xl border border-zinc-100 bg-zinc-50/50 p-8 transition-all hover:border-zinc-200 hover:bg-white hover:shadow-xl hover:shadow-zinc-200/50">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-zinc-900 shadow-sm transition-colors group-hover:bg-zinc-900 group-hover:text-white">
        {icon}
      </div>
      <h3 className="mt-6 text-xl font-bold text-zinc-900">{title}</h3>
      <p className="mt-3 leading-relaxed text-zinc-600">{description}</p>
    </div>
  );
}
