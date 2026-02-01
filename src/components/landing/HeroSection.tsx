import { useRef, useState } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import HeroImage from '@/assets/hero.webp';
import { ArrowRight, Sparkles, Brain, Code2, Layers, Zap } from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const statsVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.6,
    },
  },
};

export const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(heroRef, { once: true });
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // Success handled by animation
    }
  };

  return (
    <section ref={heroRef} className="relative min-h-screen pt-20 pb-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px]"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      {/* Floating icons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { Icon: Brain, pos: 'top-1/4 left-[10%]', color: 'text-primary' },
          { Icon: Code2, pos: 'top-1/3 right-[15%]', color: 'text-blue-500' },
          { Icon: Layers, pos: 'bottom-1/3 left-[8%]', color: 'text-purple-500' },
          { Icon: Sparkles, pos: 'top-1/2 right-[10%]', color: 'text-yellow-500' },
        ].map(({ Icon, pos, color }, i) => (
          <motion.div
            key={i}
            className={`absolute ${pos} p-3 rounded-2xl bg-background/80 backdrop-blur-sm border border-border shadow-lg`}
            animate={{
              y: [-15, 15, -15],
              rotate: [-5, 5, -5],
            }}
            transition={{
              duration: 3 + i * 0.5,
              delay: i * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon className={`w-6 h-6 ${color}`} />
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Badge */}
        <motion.div className="flex justify-center mb-8" variants={itemVariants}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI-Powered Documentation</span>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-center tracking-tight mb-6"
        >
          The Brain for Your Codebase
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-center text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          Documentation that thinks, adapts, and evolves with your software.
          <span className="block mt-2">AI-native, developer-centric, and always up-to-date.</span>
        </motion.p>

        {/* CTA */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <form onSubmit={handleSubmit} className="flex w-full sm:w-auto gap-2">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:w-72 h-12 rounded-xl border-border/50 focus:border-primary"
            />
            <Button 
              type="submit"
              className="h-12 px-6 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-medium group"
            >
              Start Free
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>
        </motion.div>

        {/* Stats */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto mb-20"
          variants={statsVariants}
        >
          {[
            { value: '99.9%', label: 'Uptime' },
            { value: '50K+', label: 'Developers' },
            { value: '1M+', label: 'API Calls' },
            { value: '<100ms', label: 'Latency' },
          ].map((stat) => (
            <motion.div key={stat.label} className="text-center" variants={itemVariants}>
              <div className="text-2xl md:text-3xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Hero Image */}
        <motion.div
          variants={itemVariants}
          className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50 group"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent z-10 pointer-events-none" />
          <motion.img
            src={HeroImage}
            alt="Lumina Dashboard"
            className="w-full h-auto"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.7 }}
          />
          
          {/* Floating UI elements */}
          <motion.div 
            className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/90 backdrop-blur-sm border border-border/50 text-xs font-medium"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2 }}
          >
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Live Sync
          </motion.div>
          
          <motion.div 
            className="absolute bottom-4 right-4 p-3 rounded-xl bg-background/90 backdrop-blur-sm border border-border/50 shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
          >
            <div className="flex items-center gap-2 text-xs">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="font-medium">AI Processing...</span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};
