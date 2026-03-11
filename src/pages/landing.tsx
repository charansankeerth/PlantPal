import { Link } from "react-router-dom";
import { Button } from "@/src/components/ui/button";
import { Navbar } from "@/src/components/layout/navbar";
import { ArrowRight, CheckCircle, Sprout, ShieldCheck, Droplets } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-green-50 text-[var(--color-primary)] mb-6">
              <Sprout className="w-4 h-4 mr-2" />
              AI-Powered Plant Care
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6">
              Your Smart <span className="text-[var(--color-primary)]">Plant Care</span><br /> Companion
            </h1>
            <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto mb-10">
              Monitor your plants' health, get real-time care recommendations, and diagnose issues instantly with our AI assistant.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/dashboard">
                <Button size="lg" className="rounded-full px-8 text-lg h-14">
                  Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/library">
                <Button variant="outline" size="lg" className="rounded-full px-8 text-lg h-14">
                  Explore Library
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Hero Image / Illustration Placeholder */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-16 relative mx-auto max-w-5xl"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-50 aspect-[16/9] flex items-center justify-center">
               <img 
                 src="https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&q=80&w=2000" 
                 alt="Dashboard Preview" 
                 className="object-cover w-full h-full opacity-90 hover:opacity-100 transition-opacity duration-700"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to keep your plants thriving
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              PlantPal combines advanced AI with simple tools to make plant care effortless.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Plant Health Diagnosis",
                description: "Snap a photo of your sick plant and get an instant diagnosis and treatment plan."
              },
              {
                icon: Droplets,
                title: "Smart Care Schedules",
                description: "Never forget to water again. Get personalized reminders based on your plant's specific needs."
              },
              {
                icon: Sprout,
                title: "Growth Tracking",
                description: "Monitor your plant's progress over time with visual logs and health stats."
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-[var(--color-primary)] mb-6">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[var(--color-primary)] rounded-3xl p-8 md:p-16 text-center text-white overflow-hidden relative">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to grow your urban jungle?</h2>
              <p className="text-green-100 text-lg mb-10">
                Join thousands of plant parents who trust PlantPal for their green friends.
              </p>
              <Link to="/dashboard">
                <Button size="lg" variant="secondary" className="rounded-full px-8 h-14 text-lg font-semibold">
                  Start for Free
                </Button>
              </Link>
            </div>
            
            {/* Decorative circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-bold text-xl text-slate-900">
            <Sprout className="text-[var(--color-primary)]" />
            <span>PlantPal</span>
          </div>
          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} PlantPal. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-slate-900">Privacy</a>
            <a href="#" className="text-slate-500 hover:text-slate-900">Terms</a>
            <a href="#" className="text-slate-500 hover:text-slate-900">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
