import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageSquare, HelpCircle } from 'lucide-react';
import { faqs, siteConfig } from '@/data/constants';
import ScrollReveal from '@/components/custom/ScrollReveal';

const supportCards = [
  { icon: Mail, title: 'Email Us', description: siteConfig.email },
  { icon: Phone, title: 'Call Us', description: siteConfig.phone, note: 'Mon-Fri, 9AM-6PM' },
  {
    icon: MessageSquare,
    title: 'Live Chat',
    description: 'Chat with our team',
    note: 'Available 24/7',
  },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="pt-20 md:pt-24">
      {/* Header */}
      <section className="container py-12 md:py-16 text-center max-w-xl">
        <ScrollReveal>
          <h1 className="text-3xl md:text-5xl font-light tracking-tight">Get in Touch</h1>
          <p className="mt-4 text-muted-foreground">Have a question? We'd love to hear from you.</p>
        </ScrollReveal>
      </section>

      {/* Support Cards */}
      <section className="container pb-12">
        <div className="grid gap-4 md:grid-cols-3 max-w-3xl mx-auto">
          {supportCards.map((card, i) => (
            <ScrollReveal key={card.title} delay={i * 0.08}>
              <div className="rounded-xl border border-border/50 p-6 text-center hover:border-foreground/20 transition-colors">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-foreground/5 mb-3">
                  <card.icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-medium">{card.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{card.description}</p>
                {card.note && (
                  <p className="text-[10px] text-muted-foreground/60 mt-0.5">{card.note}</p>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-muted/30 py-12 md:py-20">
        <div className="container max-w-lg mx-auto">
          <ScrollReveal>
            <h2 className="text-xl font-semibold text-center mb-6">Send us a message</h2>
          </ScrollReveal>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  Name
                </label>
                <input className="w-full h-11 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  Email
                </label>
                <input className="w-full h-11 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors" />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                Subject
              </label>
              <input className="w-full h-11 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                Message
              </label>
              <textarea
                rows={4}
                className="w-full px-3 py-2.5 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-foreground text-background py-3 text-sm font-medium hover:opacity-90 transition-all"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="container py-12 md:py-20 max-w-2xl mx-auto">
        <ScrollReveal>
          <h2 className="text-xl font-semibold text-center mb-8">Frequently Asked Questions</h2>
        </ScrollReveal>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border border-border/50 overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex items-center justify-between w-full px-4 py-3.5 text-sm font-medium text-left hover:bg-foreground/5 transition-colors"
              >
                {faq.question}
                <HelpCircle
                  className={`h-4 w-4 text-muted-foreground transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                />
              </button>
              {openFaq === i && (
                <div className="px-4 pb-3.5 text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Map placeholder */}
      <section className="container pb-12 md:pb-20">
        <div className="rounded-xl bg-muted h-64 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="mx-auto h-8 w-8 text-muted-foreground/50 mb-2" />
            <p className="text-sm text-muted-foreground">{siteConfig.address}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
