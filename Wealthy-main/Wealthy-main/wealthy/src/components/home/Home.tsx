import React from 'react';
import { ArrowRight, ChevronDown, BarChart3, TrendingUp, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';
import { motion } from 'motion/react';

interface HomeProps {
  onNavigate: (view: 'dashboard' | 'transactions' | 'insights') => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col w-full bg-white dark:bg-gray-950">
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 overflow-hidden">
        {/* Background glows */}
        <div className="absolute top-1/4 left-1/4 w-[30rem] h-[30rem] bg-emerald-500/20 dark:bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-purple-500/20 dark:bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 flex flex-col items-center text-center max-w-5xl space-y-8"
        >
          <div className="w-32 h-32 md:w-40 md:h-40 mb-4 drop-shadow-2xl rounded-3xl border border-white/20 dark:border-gray-700/30 bg-white/10 dark:bg-gray-900/10 backdrop-blur-sm p-2 overflow-hidden">
            <img 
              src="/logo.png" 
              alt="Wealthy Logo" 
              className="w-full h-full object-cover rounded-2xl" 
              onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800'; }} 
            />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
            Welcome to Wealthy.
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">
            Your personal financial companion designed to track your expenses, visualize your wealth growth, and secure your financial future. Experience seamless money management.
          </p>
          
          <Button 
            size="lg" 
            onClick={() => onNavigate('dashboard')} 
            className="h-14 px-8 text-lg font-semibold rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-[0_0_40px_rgba(16,185,129,0.6)] transition-all duration-300"
          >
            Get Started Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 15, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute bottom-10 text-gray-400 dark:text-gray-500 flex flex-col items-center gap-2"
        >
          <span className="text-sm font-medium uppercase tracking-widest">Scroll Down</span>
          <ChevronDown className="h-6 w-6" />
        </motion.div>
      </section>

      {/* Section 1: Visual Insights */}
      <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20 py-20 overflow-hidden border-t border-gray-100 dark:border-gray-900">
        <div className="max-w-[1600px] w-full flex flex-col md:flex-row items-center gap-16 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-6"
          >
            <div className="h-16 w-16 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <BarChart3 className="h-8 w-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">Visual Insights</h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Make data-driven decisions with clear, actionable visualizations of your spending and income. 
              Our interactive charts break down your financial habits so you can easily identify where your money goes 
              and find new ways to optimize your budget.
            </p>
            <Button onClick={() => onNavigate('insights')} variant="outline" className="h-12 px-6 rounded-full border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400">
              Explore Insights <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-transparent rounded-[3rem] blur-3xl -z-10"></div>
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000" alt="Data Visualization" className="w-full h-auto rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-800/50 object-cover aspect-[4/3]" />
          </motion.div>
        </div>
      </section>

      {/* Section 2: Track Growth */}
      <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20 py-20 bg-gray-50/50 dark:bg-gray-900/20 overflow-hidden border-t border-gray-100 dark:border-gray-900">
        <div className="max-w-[1600px] w-full flex flex-col md:flex-row-reverse items-center gap-16 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-6"
          >
            <div className="h-16 w-16 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <TrendingUp className="h-8 w-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">Track Growth</h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Watch your net worth build as you monitor income and expense trends over time with absolute clarity. 
              Set financial goals, track your progress, and celebrate milestones as you steadily grow your personal wealth.
            </p>
            <Button onClick={() => onNavigate('dashboard')} variant="outline" className="h-12 px-6 rounded-full border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-700 dark:text-blue-400">
              Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tl from-blue-500/20 to-transparent rounded-[3rem] blur-3xl -z-10"></div>
            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" alt="Growth Tracking" className="w-full h-auto rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-800/50 object-cover aspect-[4/3]" />
          </motion.div>
        </div>
      </section>

      {/* Section 3: Secure & Private */}
      <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-20 py-20 overflow-hidden border-t border-gray-100 dark:border-gray-900">
        <div className="max-w-[1600px] w-full flex flex-col md:flex-row items-center gap-16 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-6"
          >
            <div className="h-16 w-16 bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white tracking-tight">Secure & Private</h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Your data is secured with industry-leading, on-device local encryption for absolute peace of mind. 
              We believe your financial information belongs to you alone, which is why we prioritize privacy in every feature.
            </p>
            <Button onClick={() => onNavigate('transactions')} variant="outline" className="h-12 px-6 rounded-full border-purple-200 dark:border-purple-800 hover:bg-purple-50 dark:hover:bg-purple-900/20 text-purple-700 dark:text-purple-400">
              View Transactions <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-transparent rounded-[3rem] blur-3xl -z-10"></div>
            <img src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=1000" alt="Secure Transactions" className="w-full h-auto rounded-3xl shadow-2xl border border-gray-200/50 dark:border-gray-800/50 object-cover aspect-[4/3]" />
          </motion.div>
        </div>
      </section>
    </div>
  );
};
