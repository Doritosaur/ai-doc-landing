import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { AnimatedCard } from '@/components/animations/AnimatedCard';
import { RevealOnScroll } from '@/components/animations/ScrollProgress';
import { 
  Brain, 
  Zap, 
  Shield, 
  Globe, 
  Sparkles, 
  Code2,
  Workflow,
  Cpu
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Semantic Understanding',
    description: 'Our AI comprehends the context and intent behind your code, not just the syntax.',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: Zap,
    title: 'Real-time Updates',
    description: 'Documentation stays in sync with your codebase automatically as you push changes.',
    color: 'from-yellow-500 to-orange-600',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption for your sensitive code.',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: Globe,
    title: 'Global CDN',
    description: 'Lightning-fast documentation delivery to your team anywhere in the world.',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    icon: Code2,
    title: 'Multi-language Support',
    description: 'Works with Python, TypeScript, Go, Rust, and 20+ programming languages.',
    color: 'from-pink-500 to-rose-600',
  },
  {
    icon: Workflow,
    title: 'CI/CD Integration',
    description: 'Seamlessly integrates with GitHub Actions, GitLab CI, and Jenkins.',
    color: 'from-indigo-500 to-blue-600',
  },
];

export const FeaturesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          ref={titleRef}
          className="text-center mb-20"
          initial={{ opacity: 0 }}
          animate={isTitleInView ? { opacity: 1 } : {}}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isTitleInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Features</span>
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Architected for the
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
              AI Era
            </span>
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Seamlessly blending human creativity with artificial intelligence to keep
            your docs fresh, accurate, and useful for both developers and agents.
          </motion.p>
        </motion.div>

        {/* Main Lottie Animation */}
        <RevealOnScroll className="mb-20">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-background to-muted border border-border/50 p-8">
            <DotLottieReact
              src="https://lottie.host/98d05b8c-3a7e-4890-b240-14d5b1227f57/zZGu0LIFSv.lottie"
              loop
              autoplay
              className="w-full max-w-3xl mx-auto"
            />
          </div>
        </RevealOnScroll>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {features.map((feature, index) => (
            <AnimatedCard
              key={feature.title}
              delay={index * 100}
              className="group p-6 rounded-2xl bg-background/50 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-colors duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </AnimatedCard>
          ))}
        </div>

        {/* Secondary Section - Assistant */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <RevealOnScroll direction="left">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20">
                <Cpu className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-blue-500">AI Assistant</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold">
                Context-Aware Developer Assistant
              </h3>
              <p className="text-lg text-muted-foreground">
                Turn every documentation visit into a guided conversation.
                Our AI understands your specific versioning and context.
              </p>
              <ul className="space-y-3">
                {[
                  'Natural language code search',
                  'Smart code examples',
                  'Version-specific answers',
                  'Integration suggestions',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="right">
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-blue-500/5 to-purple-500/5 border border-border/50 p-4">
              <DotLottieReact
                src="https://lottie.host/bbf202a0-53a3-4707-9f1e-6b5671446cb9/qTfoVa7p0k.lottie"
                loop
                autoplay
                className="w-full"
              />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};
