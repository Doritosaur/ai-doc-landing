import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useHomeState } from '@/store/home';
import { RevealOnScroll } from '@/components/animations/ScrollProgress';
import { Marquee, TestimonialCard } from '@/components/animations/TestimonialMarquee';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Lumina completely transformed how our team handles documentation. It's like having an extra engineer who never sleeps.",
    author: "Sarah Chen",
    role: "VP of Engineering",
    company: "TechCorp",
  },
  {
    quote: "The AI-powered suggestions are incredibly accurate. Our documentation quality improved 10x overnight.",
    author: "Marcus Johnson",
    role: "Lead Developer",
    company: "StartupXYZ",
  },
  {
    quote: "Best developer experience investment we've made. The time savings alone paid for itself in the first month.",
    author: "Emily Rodriguez",
    role: "CTO",
    company: "DataFlow",
  },
  {
    quote: "Finally, documentation that stays in sync with our codebase automatically. A game-changer for our team.",
    author: "David Kim",
    role: "Engineering Manager",
    company: "CloudScale",
  },
  {
    quote: "The semantic search is mind-blowing. Finding the right documentation has never been easier.",
    author: "Lisa Wang",
    role: "Senior Engineer",
    company: "AIFirst",
  },
  {
    quote: "Enterprise-grade security with consumer-grade UX. Exactly what we needed for our compliance requirements.",
    author: "James Miller",
    role: "Security Lead",
    company: "SecureBank",
  },
];

export const CustomersSection = () => {
  const carousel = useHomeState((s) => s.carousel);
  const titleRef = useRef<HTMLDivElement>(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div 
          ref={titleRef}
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          animate={isTitleInView ? { opacity: 1 } : {}}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isTitleInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Quote className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Testimonials</span>
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Loved by Developers
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isTitleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            From frontier AI companies to consumer brands, leaders across
            industries scale with Lumina.
          </motion.p>
        </motion.div>

        {/* Customer Logos Marquee */}
        <RevealOnScroll className="mb-20">
          <Marquee speed={40} pauseOnHover className="py-8">
            {carousel.map((item) => (
              <div
                key={item.name}
                className="w-[300px] h-[200px] mx-4 rounded-2xl overflow-hidden bg-muted/50 border border-border/50 group cursor-pointer"
              >
                <div className="relative w-full h-full">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-sm font-medium line-clamp-2 text-foreground/80">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </Marquee>
        </RevealOnScroll>

        {/* Testimonials Marquee */}
        <RevealOnScroll>
          <div className="space-y-6">
            <Marquee speed={35} pauseOnHover>
              {testimonials.slice(0, 3).map((t, i) => (
                <TestimonialCard key={i} {...t} />
              ))}
            </Marquee>
            <Marquee speed={35} direction="right" pauseOnHover>
              {testimonials.slice(3, 6).map((t, i) => (
                <TestimonialCard key={i} {...t} />
              ))}
            </Marquee>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
