import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { AnimatedCard } from '@/components/animations/AnimatedCard';
import { RevealOnScroll } from '@/components/animations/ScrollProgress';
import { StatCard } from '@/components/animations/CountUp';
import { 
  Building2, 
  Shield, 
  Users, 
  Headphones, 
  Lock, 
  CheckCircle2,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const enterpriseFeatures = [
  {
    icon: Users,
    title: 'SSO & SAML',
    description: 'Single sign-on with SAML 2.0, Okta, Azure AD, and Google Workspace integration.',
  },
  {
    icon: Lock,
    title: 'Advanced Permissions',
    description: 'Granular access controls with role-based permissions and audit logs.',
  },
  {
    icon: Headphones,
    title: 'Priority Support',
    description: '24/7 dedicated support with a 1-hour response time SLA.',
  },
  {
    icon: Shield,
    title: 'Compliance Ready',
    description: 'SOC 2, GDPR, HIPAA, and ISO 27001 certified infrastructure.',
  },
];

const stats = [
  { value: 99.99, suffix: '%', label: 'Uptime SLA' },
  { value: 24, suffix: '/7', label: 'Support' },
  { value: 1, suffix: 'hr', label: 'Response Time' },
  { value: 500, suffix: '+', label: 'Enterprise Customers' },
];

export const EnterpriseSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const isHeaderInView = useInView(headerRef, { once: true });

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden bg-muted/30">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-primary/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div 
          ref={headerRef}
          className="text-center mb-16"
          initial={{ opacity: 0 }}
          animate={isHeaderInView ? { opacity: 1 } : {}}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <Building2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Enterprise</span>
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Built for Scale
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Enterprise-grade security, compliance, and support for organizations
            that demand the best.
          </motion.p>
        </motion.div>

        {/* Stats */}
        <RevealOnScroll className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map((stat) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </RevealOnScroll>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Left side - Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {enterpriseFeatures.map((feature, index) => (
              <AnimatedCard
                key={feature.title}
                delay={index * 100}
                className="p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </AnimatedCard>
            ))}
          </div>

          {/* Right side - CTA */}
          <RevealOnScroll direction="right" className="lg:sticky lg:top-32">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-background border border-primary/20">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-4">
                Ready to transform your documentation?
              </h3>
              <p className="text-muted-foreground mb-6">
                Join hundreds of enterprise teams using Lumina to scale their
                developer experience. Get a personalized demo tailored to your needs.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Custom implementation plan',
                  'Dedicated success manager',
                  'Migration assistance',
                  'Custom SLA options',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 group">
                Talk to Sales
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </RevealOnScroll>
        </div>

        {/* Trust badges */}
        <RevealOnScroll className="flex flex-wrap items-center justify-center gap-8 pt-12 border-t border-border/50">
          {['SOC 2 Type II', 'GDPR Compliant', 'ISO 27001', 'HIPAA Ready'].map((badge) => (
            <div key={badge} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="w-4 h-4 text-primary" />
              {badge}
            </div>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
};
