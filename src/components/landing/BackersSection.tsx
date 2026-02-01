import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useHomeState } from '@/store/home';
import { Marquee } from '@/components/animations/TestimonialMarquee';

export const BackersSection = () => {
  const backers = useHomeState((s) => s.backers);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true });

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground font-medium">
            Trusted by engineering teams at
          </p>
        </motion.div>

        {/* Marquee of logos */}
        <Marquee speed={40} pauseOnHover className="py-4">
          {backers.map((backer) => (
            <div
              key={backer.name}
              className="flex items-center justify-center px-8 py-4 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300"
            >
              <img
                src={backer.image}
                alt={backer.name}
                className="h-8 w-auto object-contain"
              />
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};
