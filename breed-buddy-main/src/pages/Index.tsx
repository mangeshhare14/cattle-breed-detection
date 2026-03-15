import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, ScanLine, Database, Zap } from "lucide-react";
import heroCow from "@/assets/hero-cow.jpg";
import Navbar from "@/components/Navbar";

const features = [
  {
    icon: ScanLine,
    title: "Computer Vision",
    description: "Advanced image recognition trained on 50+ indigenous breeds",
  },
  {
    icon: Database,
    title: "Comprehensive Dataset",
    description: "Curated gallery of Bos Indicus and Bubalus Bubalis specimens",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Get breed identity, traits, and origin in under 3 seconds",
  },
];

const stats = [
  { value: "50+", label: "Breeds" },
  { value: "98%", label: "Accuracy" },
  { value: "<3s", label: "Response" },
  { value: "10K+", label: "Images" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-16">
        <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col items-center justify-center px-6 py-20 lg:flex-row lg:gap-16">
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Precision Agriculture
            </div>
            <h1 className="mb-6 text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Precision Breed Identification for Indian Livestock
            </h1>
            <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground lg:text-xl">
              Identify Gir, Sahiwal, Murrah, and 50+ indigenous breeds with 98% accuracy using computer vision.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link to="/upload">
                <Button variant="hero" size="lg">
                  Test Your Image
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dataset">
                <Button variant="outline" size="lg">
                  Browse Dataset
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="mt-12 flex-1 lg:mt-0"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative mx-auto max-w-lg">
              <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-[0_1px_3px_rgba(0,0,0,0.05),0_20px_40px_-15px_rgba(0,0,0,0.08)]">
                <img
                  src={heroCow}
                  alt="Gir cattle specimen"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-border/60 px-5 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">Gir Cattle</p>
                      <p className="text-xs text-muted-foreground">Bos indicus · Gujarat</p>
                    </div>
                    <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary">
                      98.4%
                    </span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-2xl bg-primary/5" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border/60 px-6 md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="py-10 text-center"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-mono text-3xl font-semibold text-foreground">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            className="mb-16 text-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Scientific-grade identification
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Our computer vision pipeline analyzes morphological features — horn curvature, coat patterns, body structure — to deliver precise breed classification.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="rounded-2xl border border-border/60 bg-card p-8 shadow-[0_1px_3px_rgba(0,0,0,0.05),0_10px_15px_-3px_rgba(0,0,0,0.02)] transition-shadow hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                  <feature.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 py-10">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-muted-foreground">
          <p>CattleDetect — Precision breed identification for Indian livestock.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
