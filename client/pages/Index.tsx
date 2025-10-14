import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SectionGrid from "@/components/shop/SectionGrid";
import { featureIcons, bestSellers, newArrivals } from "@/data/gallery";

export default function Index() {
  return (
    <div className="relative">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50rem_30rem_at_-10%_-10%,hsl(var(--primary)/0.08),transparent_60%),radial-gradient(35rem_25rem_at_110%_-20%,hsl(var(--accent-foreground)/0.06),transparent_60%),linear-gradient(to_bottom_right,hsl(var(--background)),hsl(var(--background)))]" />

      {/* Hero */}
      <section className="container grid gap-10 py-20 md:grid-cols-2 md:gap-14 md:py-28">
        <div>
          <span className="inline-block rounded-full border border-border/60 bg-secondary px-3 py-1 text-xs font-semibold tracking-wide text-secondary-foreground">
            Mettle Fairy — Nurture your skin
          </span>
          <h1 className="mt-5 font-display text-4xl leading-tight md:text-6xl">
            We don’t compromise on our ingredients!
          </h1>
          <p className="mt-4 max-w-prose text-lg text-muted-foreground">
            Because when you want natural product, we must give you the best.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="px-6 py-6 text-base">
              <Link to="/products">Shop natural care</Link>
            </Button>
            <Button asChild variant="outline" className="px-6 py-6 text-base">
              <Link to="/our-story">Read our story</Link>
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-primary/20 blur-2xl" />
          <div className="absolute -bottom-8 -left-6 h-24 w-24 rounded-full bg-accent-foreground/10 blur-2xl" />
          <div className="relative rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm backdrop-blur">
            <h3 className="font-display text-2xl">100% Natural, Sustainable, Non‑Toxic & Organic</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              At Mettle Fairy, we craft high‑quality, handmade cosmetics that are as good for your skin as they are for the planet. Ethically sourced ingredients, zero harsh chemicals, and eco‑friendly packaging.
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <li className="rounded-lg bg-secondary/60 px-3 py-2">Cold‑process soaps</li>
              <li className="rounded-lg bg-secondary/60 px-3 py-2">Rich botanical oils</li>
              <li className="rounded-lg bg-secondary/60 px-3 py-2">Refill‑friendly</li>
              <li className="rounded-lg bg-secondary/60 px-3 py-2">Cruelty‑free</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Brand promises icons */}
      <section className="container border-y border-border/60 py-6 md:py-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {featureIcons.map((f) => (
            <div key={f.src} className="flex items-center justify-center gap-3 rounded-xl bg-secondary/40 px-3 py-2">
              <img src={f.src} alt={f.label} loading="lazy" className="h-7 w-7 object-contain" />
              <span className="text-sm font-semibold">{f.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section id="our-story" className="container py-16 md:py-24">
        <h2 className="font-display text-3xl md:text-4xl">Our Story</h2>
        <div className="mt-4 grid gap-6 text-base leading-relaxed text-foreground/80 md:grid-cols-2">
          <p>
            At the heart of Mettle Fairy Soap House lies a simple yet profound belief: true beauty comes from within, and it’s nurtured by nature itself. We are passionate about providing our customers with the highest quality handmade cosmetics, crafted with a deep respect for both their skin and the environment.
          </p>
          <p>
            We understand the allure of instant gratification. Chemical‑laden products often deliver quick results, but these fleeting triumphs come at a cost. At Mettle Fairy Soap House, we embrace the wisdom of nature, carefully selecting organic and natural ingredients for our creations. While natural remedies may require patience, the results are transformative—working in harmony with your skin for lasting, healthy beauty.
          </p>
        </div>
        <p className="mt-4 max-w-4xl text-base leading-relaxed text-foreground/80">
          Our signature offering? A delightful array of handmade cold‑process soaps. Crafted with meticulous care, each bar is a testament to the power of natural ingredients—cleansing and nourishing without stripping your skin of its natural oils. With your unwavering support, we are on the verge of realizing our dream.
        </p>
      </section>

      {/* Founder & Director messages */}
      <section className="container grid gap-6 py-8 md:grid-cols-2 md:gap-8 md:py-16">
        <article className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">From the Founder</div>
          <h3 className="mt-1 font-display text-2xl">Dear Mettle Fairies</h3>
          <div className="mt-4 space-y-4 text-foreground/80">
            <p>
              The word ‘Mettle’ means the ability to cope with difficulties, hurdles, and spirit; hence, I have proposed the name “Mettle Fairy” with the expectation that I would overcome challenges while creating a Mettle Fairy Community with women who are real Mettle Fairies!
            </p>
            <p>
              The quest for the art of soap‑making started due to my curiosity to explore the great art of making cold‑process soaps. I realized that making soaps is not an easy task. It involves great knowledge in chemistry and common sense; hence I have great respect for handmade soap makers throughout the world.
            </p>
            <p>
              Initially, the start was humble with a minimal list of raw materials, but the thirst for knowledge led me to perform great magic in cosmetic formulation with rich luxurious oils, butters, and other natural ingredients. Quality products require quality ingredients. I decided not to compromise on product quality. Your skin is precious and deserves pampering.
            </p>
            <p>
              My moral support came from my beloved best friend and Director, Ruksana, who walked alongside me through challenges. Our ultimate goal is to create a Mettle Fairy village with empowered women, assigning a small percentage of profits for the upliftment of women and children.
            </p>
            <div className="mt-4 text-sm font-semibold">LEEMA ROSE — Founder</div>
          </div>
        </article>
        <article className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary">Message from the Director</div>
          <h3 className="mt-1 font-display text-2xl">Every heart receives what it seeks</h3>
          <div className="mt-4 space-y-4 text-foreground/80">
            <p>
              I was first introduced to the idea of pure organic soap by my soul mate, the founder of Mettle Fairy, Leema Rose. Since then, I have never attempted another product from any other brand. The visible change I experienced while using these pure products made me join hands with this brand.
            </p>
            <p>
              This joint venture is a true success since I am able to witness many happy faces. We have decided to contribute to the community by appropriating a portion of our profit by selling our products. We give you trust in the process of selling our products!
            </p>
            <div className="mt-4 text-sm font-semibold">RUKSANA K ZUBAIR — Director</div>
          </div>
        </article>
      </section>

      {/* Sustainability */}
      <section className="container grid gap-6 py-8 md:grid-cols-2 md:gap-10 md:py-16">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">We care for you</h2>
          <p className="mt-4 text-foreground/80">
            We want to keep our promise; hence, we have decided not to compromise on sustainability. We care about reducing plastic usage and adopting nature‑friendly packaging systems. We choose to contribute more to recycling efforts, supporting waste collectors, respecting them, and contributing to their welfare to keep our environment clean and livable.
          </p>
          <p className="mt-3 text-foreground/80">Live and let live is our motto towards sustainability.</p>
        </div>
        <div className="rounded-2xl border border-border/60 bg-secondary/40 p-6">
          <ul className="grid gap-3 text-sm">
            <li className="rounded-lg bg-background px-4 py-3 shadow-sm">Eco‑friendly packaging</li>
            <li className="rounded-lg bg-background px-4 py-3 shadow-sm">Minimal plastic usage</li>
            <li className="rounded-lg bg-background px-4 py-3 shadow-sm">Supporting waste collectors</li>
            <li className="rounded-lg bg-background px-4 py-3 shadow-sm">Refill & reuse initiatives</li>
          </ul>
        </div>
      </section>

      {/* B3 Movement */}
      <section className="container py-16 md:py-20">
        <div className="rounded-3xl border border-border/60 bg-card/60 p-8 md:p-12">
          <h2 className="font-display text-3xl md:text-4xl">B3 — Break Barriers Beautifully</h2>
          <p className="mt-3 max-w-3xl text-foreground/80">
            You are entitled to the privacy of grooming yourself. Self‑love is essential. Enhance your beauty with natural, environmentally friendly ingredients for results that last. Let us Break Barriers Beautifully.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/b3">Join the movement</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/contact">Work with us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="container grid gap-8 py-16 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">Why choose us?</h2>
          <p className="mt-3 text-foreground/80">
            Because our products give the best results to customers tired of chemically‑laden cosmetics. We craft high‑quality, handmade cosmetics using the finest ethically‑sourced, natural ingredients. Say goodbye to harsh chemicals and hello to healthy, radiant skin.
          </p>
          <p className="mt-3 text-foreground/80">
            Our eco‑friendly packaging and refilling programs minimize environmental impact—feel good about every purchase.
          </p>
        </div>
        <div className="rounded-2xl border border-border/60 bg-secondary/40 p-6">
          <h3 className="font-display text-2xl">Uncover the ‘Why’ behind our best</h3>
          <p className="mt-3 text-foreground/80">
            We believe in the power of nature. Our products are formulated with luxurious butters, rich oils, waxes, additives, essential oils and 100% natural and organic ingredients, ensuring exceptional results without harmful chemicals.
          </p>
          <p className="mt-3 text-foreground/80">
            We are committed to ethical sourcing, sustainable practices, and giving back through women’s empowerment initiatives and support for waste disposal workers.
          </p>
        </div>
      </section>

      {/* How we make products */}
      <section className="container grid gap-8 py-16 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">How do we make our products?</h2>
          <p className="mt-3 text-foreground/80">
            Our journey began with a love for nature and a desire to create something truly special. We meticulously source the finest natural ingredients, blending them with care and intention to craft skincare that nourishes deeply. Every product is handmade with love, reflecting our commitment to ethical practices and a healthier planet.
          </p>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card/60 p-6">
          <h3 className="font-display text-2xl">Nurture Your Skin with Mettle Fairy</h3>
          <p className="mt-3 text-foreground/80">
            Designed to nourish, hydrate, and rejuvenate, Mettle Fairy products empower your skin with the strength and resilience it needs to thrive. Specially crafted with pure, natural ingredients and a touch of magic, Mettle Fairy helps you unleash your inner glow.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/products">Browse products</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/contact">Talk to us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Product galleries */}
      <SectionGrid
        title="Meet the Evergreen Collection"
        subtitle="Always available. Always wonderful."
        tags={[
          "No Palm Oil",
          "No Phthalates",
          "No Parabens",
          "No Animal Testing",
          "Vegan Friendly",
          "Sourced Sustainably",
          "Made in India",
        ]}
        products={bestSellers}
      />

      {/* How it works */}
      <section className="container py-12 md:py-16">
        <h2 className="font-display text-3xl md:text-4xl">How it works</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
            <div className="text-sm font-semibold text-primary">Capture</div>
            <p className="mt-2 text-foreground/80">Each batch begins with the best of nature — cold‑process techniques protect delicate botanicals and lock in skincare benefits.</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
            <div className="text-sm font-semibold text-primary">Convert</div>
            <p className="mt-2 text-foreground/80">Oils, butters and actives are carefully balanced to create creamy lather, long‑lasting bars and naturally beautiful aromas.</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
            <div className="text-sm font-semibold text-primary">Clean</div>
            <p className="mt-2 text-foreground/80">Soaps cure slowly to become extra‑gentle and effective — leaving skin clean, soft and comfortable.</p>
          </div>
        </div>
      </section>

      {/* Feature split with product collage */}
      <section className="container grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-16">
        <div>
          <h3 className="font-display text-3xl md:text-4xl">Sustain Eraser</h3>
          <p className="mt-3 text-foreground/80">New arrivals crafted to be kind to skin and planet. Thoughtful sourcing, minimal plastic, recyclable packaging.</p>
          <div className="mt-6 flex gap-3">
            <a href="#" className="pointer-events-none text-sm text-foreground/50">Learn more</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src={newArrivals[0].image} alt={newArrivals[0].alt} className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
          <img src={newArrivals[1].image} alt={newArrivals[1].alt} className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
          <img src={newArrivals[2].image} alt={newArrivals[2].alt} className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
          <img src={newArrivals[3].image} alt={newArrivals[3].alt} className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
        </div>
      </section>

      {/* Starter kit style block */}
      <section className="container grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-16">
        <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6">
          <img src={bestSellers[0].image} alt={bestSellers[0].alt} className="aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
        </div>
        <div>
          <h3 className="font-display text-3xl md:text-4xl">Get the Starter Kit</h3>
          <p className="mt-3 text-foreground/80">A curated set of our customer‑favourite soaps to begin your natural routine.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/products" className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Shop starter kit</a>
            <a href="/our-story" className="inline-flex items-center rounded-md border border-border px-4 py-2 text-sm font-semibold">Why natural?</a>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container py-12 md:py-16">
        <h2 className="font-display text-3xl md:text-4xl">Read Our Reviews</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {["Skin feels amazing","My go‑to soaps","Beautifully packaged"].map((headline, i) => (
            <div key={i} className="rounded-2xl border border-border/60 bg-card/60 p-6 shadow-sm">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, s) => (
                  <span key={s}>★</span>
                ))}
              </div>
              <div className="mt-2 text-sm font-semibold">{headline}</div>
              <p className="mt-2 text-sm text-foreground/80">Gentle, effective and smells wonderful. I love that it’s eco‑friendly and supports a conscious community.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pledge banner */}
      <section className="container grid items-center gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-16">
        <div className="rounded-2xl border border-border/60 bg-secondary/50 p-6">
          <h3 className="font-display text-2xl">Because shipping creates emissions.</h3>
          <p className="mt-2 text-foreground/80">We offset carbon with responsible packaging and optimized logistics. Choosing Mettle Fairy means caring for the planet.</p>
          <a href="#" className="pointer-events-none mt-4 inline-flex w-fit items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">See Our Forest</a>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-4">
          <img src={newArrivals[14].image} alt={newArrivals[14].alt} className="aspect-[16/9] w-full rounded-xl object-cover" loading="lazy" />
        </div>
      </section>
    </div>
  );
}
