import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { RevealText, FadeIn } from "@/components/RevealText";

import heroShoe from "@/assets/hero-shoe.jpg";
import shoeRunner from "@/assets/shoe-runner.jpg";
import shoeBasketball from "@/assets/shoe-basketball.jpg";
import shoeLifestyle from "@/assets/shoe-lifestyle.jpg";
import shoeTrail from "@/assets/shoe-trail.jpg";
import shoeSoccer from "@/assets/shoe-soccer.jpg";
import shoeSkate from "@/assets/shoe-skate.jpg";
import shoeHiking from "@/assets/shoe-hiking.jpg";
import shoeCasual from "@/assets/shoe-casual.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "STRIDE.LAB — Performance & Lifestyle Footwear Store" },
      {
        name: "description",
        content:
          "Shop running, basketball, trail, lifestyle and more. Premium shoes for every athlete and everyday wear.",
      },
      { property: "og:title", content: "STRIDE.LAB — Shop Premium Footwear" },
      {
        property: "og:description",
        content: "Hundreds of styles across running, basketball, trail, lifestyle and outdoor.",
      },
    ],
  }),
  component: Index,
});

const CATEGORIES = [
  { name: "Running", count: 84, image: shoeRunner },
  { name: "Basketball", count: 42, image: shoeBasketball },
  { name: "Lifestyle", count: 126, image: shoeLifestyle },
  { name: "Trail", count: 38, image: shoeTrail },
  { name: "Soccer", count: 29, image: shoeSoccer },
  { name: "Skate", count: 51, image: shoeSkate },
  { name: "Hiking", count: 34, image: shoeHiking },
  { name: "Casual", count: 97, image: shoeCasual },
];

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  colors: string[];
};

const PRODUCTS: Product[] = [
  { id: "1", name: "Kinetic Oxygen-01", category: "Running", price: 280, image: heroShoe, badge: "NEW", colors: ["#0a0a0a", "#39ff14", "#ffffff"] },
  { id: "2", name: "Velocity Runner Pro", category: "Running", price: 165, originalPrice: 195, image: shoeRunner, badge: "-15%", colors: ["#c0c0c0", "#39ff14"] },
  { id: "3", name: "Court King High", category: "Basketball", price: 220, image: shoeBasketball, colors: ["#000000", "#ff2d2d"] },
  { id: "4", name: "Classic Court Low", category: "Lifestyle", price: 110, image: shoeLifestyle, colors: ["#ffffff", "#f5f5f5"] },
  { id: "5", name: "Summit Trail GTX", category: "Trail", price: 175, image: shoeTrail, badge: "BESTSELLER", colors: ["#8b5a2b", "#1a1a1a"] },
  { id: "6", name: "Strike FG Cleats", category: "Soccer", price: 145, image: shoeSoccer, colors: ["#1e40af", "#c0c0c0"] },
  { id: "7", name: "Deck Suede Low", category: "Skate", price: 85, originalPrice: 95, image: shoeSkate, badge: "SALE", colors: ["#4b5563", "#ffffff"] },
  { id: "8", name: "Ridge Leather Boot", category: "Hiking", price: 195, image: shoeHiking, colors: ["#6b3410"] },
  { id: "9", name: "Harbor Slip-On", category: "Casual", price: 70, image: shoeCasual, colors: ["#1e3a8a", "#000000"] },
  { id: "10", name: "Pulse Marathon 3", category: "Running", price: 210, image: shoeRunner, badge: "NEW", colors: ["#39ff14", "#000000"] },
  { id: "11", name: "Dunk High '92", category: "Basketball", price: 140, image: shoeBasketball, colors: ["#000000", "#ffffff", "#ff2d2d"] },
  { id: "12", name: "Daily Court", category: "Lifestyle", price: 95, image: shoeLifestyle, colors: ["#ffffff"] },
];

function Index() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden selection:bg-neon selection:text-black">
      <Nav />
      <Hero />
      <InfiniteMarquee />
      <BentoFeatures />
      <Categories />
      <ProductGrid title="Trending Now" subtitle="The styles everyone is shopping this week." products={PRODUCTS.slice(0, 8)} />
      <ScrollStorytelling />
      <ProductGrid title="New Arrivals" subtitle="Fresh drops, just in." products={PRODUCTS.slice(4, 12)} />
      <Promo />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <nav className="sticky top-0 z-50 flex w-full items-center justify-between border-b border-border bg-background/80 px-6 py-4 backdrop-blur-xl md:px-10">
      <div className="font-display text-xl font-bold tracking-tighter">
        STRIDE<span className="text-neon">.LAB</span>
      </div>
      <div className="hidden gap-8 text-xs font-medium uppercase tracking-widest md:flex">
        {["Men", "Women", "Kids", "Sale", "New"].map((l) => (
          <a key={l} href="#" className="relative group transition-colors hover:text-neon">
            {l}
            <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-neon transition-all duration-300 group-hover:w-full" />
          </a>
        ))}
      </div>
      <div className="flex items-center gap-3 text-xs">
        <button className="hidden rounded-full border border-border px-4 py-2 uppercase tracking-widest transition hover:bg-secondary md:inline-flex">
          Search
        </button>
        <button className="rounded-full bg-neon px-5 py-2 font-semibold uppercase tracking-widest text-obsidian transition hover:brightness-110">
          Cart (0)
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-10, 10]), springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden border-b border-border min-h-[85vh] flex items-center"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.03)_0%,transparent_70%)] pointer-events-none" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-10 md:py-24 w-full">
        <div>
          <span className="font-display text-[11px] uppercase tracking-[0.4em] text-neon block mb-4">
            Summer Collection 2026
          </span>
          <RevealText as="h1" className="font-display text-5xl font-bold leading-[0.95] md:text-7xl">
            Step into performance.
          </RevealText>
          <FadeIn delay={0.2}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Over 500 styles across running, basketball, trail, and lifestyle. Engineered with next-gen impact response.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#shop"
                className="rounded-full bg-neon px-8 py-3 font-display text-xs font-bold uppercase tracking-widest text-obsidian transition hover:brightness-110"
              >
                Shop All
              </a>
              <a
                href="#new"
                className="rounded-full border border-border px-8 py-3 font-display text-xs font-bold uppercase tracking-widest transition hover:bg-secondary"
              >
                New Arrivals
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="mt-10 flex gap-8 border-t border-border pt-6 text-xs text-muted-foreground">
              <div>
                <div className="font-display text-2xl font-bold text-foreground">500+</div>
                Styles
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-foreground">8</div>
                Categories
              </div>
              <div>
                <div className="font-display text-2xl font-bold text-foreground">4.8★</div>
                Avg rating
              </div>
            </div>
          </FadeIn>
        </div>
        <div className="relative flex justify-center items-center">
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative cursor-grab active:cursor-grabbing w-full"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative z-10 w-full rounded-3xl overflow-hidden shadow-2xl shadow-black/50 border border-white/5"
            >
              <img
                src={heroShoe}
                alt="Kinetic Oxygen-01"
                width={1280}
                height={1280}
                className="w-full h-auto object-cover transform scale-105"
              />
            </motion.div>
            <div className="absolute -inset-8 -z-0 rounded-full bg-neon/15 blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfiniteMarquee() {
  return (
    <div className="relative border-b border-border bg-obsidian py-4 overflow-hidden">
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="flex gap-20 pr-10 text-[10px] uppercase font-bold tracking-[0.3em] text-muted-foreground/80 font-display"
        >
          {Array(8).fill(null).map((_, idx) => (
            <span key={idx} className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-neon animate-pulse" />
              NITRO-INFUSED FOAM
              <span className="size-1.5 rounded-full bg-neon animate-pulse" />
              CARBONPROPEL PLATE
              <span className="size-1.5 rounded-full bg-neon animate-pulse" />
              AEROKNIT UPPER
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function BentoFeatures() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const features = [
    {
      id: 1,
      title: "Impact Absorption",
      desc: "Cloud-cushioned landing pads compress under pressure and spring back instantly.",
      gradient: "from-green-500/20 to-emerald-500/0",
      size: "md:col-span-2 md:row-span-1"
    },
    {
      id: 2,
      title: "Carbon Propulsion",
      desc: "Full-length carbon fiber plate returns 98% kinetic energy.",
      gradient: "from-neon/20 to-transparent",
      size: "md:col-span-1 md:row-span-2"
    },
    {
      id: 3,
      title: "Adaptive Aeroknit",
      desc: "Engineered mesh micro-adjusts to your foot temperature and swell.",
      gradient: "from-cyan-500/20 to-transparent",
      size: "md:col-span-1 md:row-span-1"
    },
    {
      id: 4,
      title: "Hyper-Grip Sole",
      desc: "All-terrain rubber formulated for lightning response in sub-zero and wet surfaces.",
      gradient: "from-lime-500/20 to-transparent",
      size: "md:col-span-1 md:row-span-1"
    }
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 border-b border-border">
      <div className="mb-12">
        <span className="font-display text-[11px] uppercase tracking-[0.4em] text-neon">
          Lab-Tested Innovation
        </span>
        <RevealText className="mt-2 font-display text-3xl font-bold md:text-4xl">
          Engineered for limits.
        </RevealText>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {features.map((f, i) => (
          <motion.div
            key={f.id}
            onHoverStart={() => setHoveredCard(i)}
            onHoverEnd={() => setHoveredCard(null)}
            className={`group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-8 backdrop-blur-sm transition-all duration-300 hover:border-neon/30 ${f.size}`}
            whileHover={{ y: -5 }}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${f.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            
            <div className="relative z-10 flex flex-col h-full justify-between gap-6">
              <div>
                <span className="font-display text-[10px] text-neon tracking-widest font-mono">0{f.id}</span>
                <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-wide group-hover:text-neon transition-colors">
                  {f.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {f.desc}
                </p>
              </div>
              <div className="text-right">
                <span className="text-neon/50 group-hover:text-neon text-sm transition-all inline-block group-hover:translate-x-1">→</span>
              </div>
            </div>
            {/* Ambient hover glow */}
            {hoveredCard === i && (
              <motion.div
                layoutId="bento-glow"
                className="absolute inset-0 -z-10 bg-radial-gradient from-neon/10 to-transparent blur-2xl pointer-events-none"
                transition={{ type: "spring", stiffness: 150, damping: 25 }}
              />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 border-b border-border">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <span className="font-display text-[11px] uppercase tracking-[0.4em] text-neon">
            Shop by Sport
          </span>
          <RevealText className="mt-2 font-display text-3xl font-bold md:text-4xl">Categories</RevealText>
        </div>
        <a href="#" className="hidden text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground md:inline">
          View all →
        </a>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {CATEGORIES.map((c, idx) => (
          <FadeIn key={c.name} delay={idx * 0.05}>
            <a
              href="#"
              className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-neon/40 hover:-translate-y-1 block"
            >
              <div className="aspect-square overflow-hidden bg-secondary/30">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex items-center justify-between p-4">
                <div>
                  <div className="font-display text-sm font-bold uppercase tracking-wider">{c.name}</div>
                  <div className="text-xs text-muted-foreground">{c.count} items</div>
                </div>
                <span className="text-neon transform transition-transform group-hover:translate-x-1">→</span>
              </div>
            </a>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function ProductCard({ p }: { p: Product }) {
  return (
    <a href="#" className="group block">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-neon/20 hover:shadow-lg hover:shadow-neon/5">
        <div className="aspect-square overflow-hidden bg-secondary/20">
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            width={1024}
            height={1024}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        {p.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-neon px-3 py-1 font-display text-[10px] font-bold uppercase tracking-widest text-obsidian">
            {p.badge}
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate font-display text-sm font-semibold group-hover:text-neon transition-colors">{p.name}</div>
          <div className="text-xs text-muted-foreground">{p.category}</div>
        </div>
        <div className="text-right">
          <div className="font-display text-sm font-bold">${p.price}</div>
          {p.originalPrice && (
            <div className="text-[11px] text-muted-foreground line-through">${p.originalPrice}</div>
          )}
        </div>
      </div>
      <div className="mt-2 flex gap-1.5">
        {p.colors.map((c) => (
          <span
            key={c}
            className="size-3 rounded-full border border-border"
            style={{ background: c }}
            aria-label={c}
          />
        ))}
      </div>
    </a>
  );
}

function ProductGrid({
  title,
  subtitle,
  products,
}: {
  title: string;
  subtitle: string;
  products: Product[];
}) {
  return (
    <section id="shop" className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <RevealText className="font-display text-3xl font-bold md:text-4xl">{title}</RevealText>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <a href="#" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground">
          See all →
        </a>
      </div>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id + title} p={p} />
        ))}
      </div>
    </section>
  );
}

function ScrollStorytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [-15, 15]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section ref={containerRef} className="bg-obsidian border-y border-border py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.02)_0%,transparent_60%)] pointer-events-none" />
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="font-display text-[11px] uppercase tracking-[0.4em] text-neon">
            Precision Alignment
          </span>
          <RevealText className="mt-3 font-display text-4xl font-bold md:text-5xl leading-tight">
            Designed to push boundaries.
          </RevealText>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Every layer is sculpted for zero-waste output and lightning response. Through countless hours of pressure map testing and elite runner trials, we created a sneaker that aligns perfectly with human kinetic vectors.
          </p>
          <div className="mt-10 space-y-6">
            {[
              { t: "Dynamic Pressure Mapping", d: "Tailored cushion distribution based on stride vectors." },
              { t: "Multi-Directional Traction", d: "Micro-ribbed sole pads latch onto extreme angles." },
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="flex gap-4">
                  <div className="flex-none size-6 rounded-full bg-neon/10 border border-neon/30 flex items-center justify-center font-mono text-[10px] text-neon font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold uppercase tracking-wider">{item.t}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{item.d}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
        <div className="relative flex justify-center items-center">
          <motion.div 
            style={{ rotate, scale }}
            className="w-full max-w-[450px] aspect-square rounded-3xl overflow-hidden border border-border bg-card/40 backdrop-blur-md shadow-2xl p-6"
          >
            <img 
              src={heroShoe} 
              alt="Engineered details" 
              className="w-full h-full object-cover rounded-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Promo() {
  return (
    <section className="border-y border-border bg-secondary/30">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-14 md:grid-cols-3 md:px-10">
        {[
          { title: "Free Shipping", body: "On all orders over $75." },
          { title: "30-Day Returns", body: "No questions asked." },
          { title: "Member Rewards", body: "Earn points on every purchase." },
        ].map((f) => (
          <div key={f.title}>
            <div className="font-display text-lg font-bold uppercase tracking-wider text-neon">
              {f.title}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">{f.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-obsidian">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-12 px-6 py-16 md:flex-row md:px-10">
        <div className="max-w-xs">
          <div className="font-display text-2xl font-bold">
            STRIDE<span className="text-neon">.LAB</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Premium footwear for athletes and everyday wear.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-12 md:grid-cols-3">
          {[
            { title: "Shop", items: ["Men", "Women", "Kids", "Sale"] },
            { title: "Help", items: ["Shipping", "Returns", "Size Guide", "Contact"] },
            { title: "Company", items: ["About", "Stores", "Careers", "Press"] },
          ].map((col) => (
            <div key={col.title}>
              <div className="mb-4 font-display text-[10px] uppercase tracking-widest text-muted-foreground">
                {col.title}
              </div>
              <ul className="space-y-2 text-sm">
                {col.items.map((i) => (
                  <li key={i} className="transition-colors hover:text-neon">
                    <a href="#">{i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 font-display text-[10px] uppercase tracking-widest text-muted-foreground md:px-10">
          <div>© 2026 STRIDE Laboratories Inc.</div>
          <div className="flex gap-6">
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
