import { motion } from 'framer-motion';
import { aboutContent } from '@/data/constants';
import ScrollReveal from '@/components/custom/ScrollReveal';

export default function AboutPage() {
  return (
    <div className="pt-20 md:pt-24">
      {/* Hero */}
      <section className="container py-12 md:py-20 text-center max-w-2xl">
        <ScrollReveal>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight">
            Our goal is to make <span className="text-accent font-semibold">premium design</span>{' '}
            accessible to everyone
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="mt-4 md:mt-6 text-lg text-muted-foreground leading-relaxed">
            {aboutContent.mission}
          </p>
        </ScrollReveal>
      </section>

      {/* Mission / Vision */}
      <section className="bg-muted/30 py-12 md:py-20">
        <div className="container">
          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="rounded-xl border border-border/50 p-8 bg-background">
                <h2 className="text-lg font-semibold mb-2">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">{aboutContent.mission}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="rounded-xl border border-border/50 p-8 bg-background">
                <h2 className="text-lg font-semibold mb-2">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">{aboutContent.vision}</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="container py-12 md:py-20">
        <ScrollReveal>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-center mb-12">
            Our Journey
          </h2>
        </ScrollReveal>
        <div className="max-w-2xl mx-auto space-y-8">
          {aboutContent.story.map((item, i) => (
            <ScrollReveal key={item.year} delay={i * 0.1}>
              <div className="relative pl-8 border-l-2 border-border/50">
                <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-foreground" />
                <span className="text-xs text-muted-foreground font-mono">{item.year}</span>
                <h3 className="text-lg font-semibold mt-1">{item.title}</h3>
                <p className="text-muted-foreground mt-1 leading-relaxed">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/30 py-12 md:py-20">
        <div className="container">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-center mb-12">
              Our Values
            </h2>
          </ScrollReveal>
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {aboutContent.values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.08}>
                <div className="rounded-xl border border-border/50 p-6 bg-background">
                  <h3 className="font-semibold mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
