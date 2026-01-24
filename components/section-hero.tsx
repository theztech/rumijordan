"use client";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

// Pre-generated particle positions to avoid impure render calls
const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  initialX: (i * 37) % 100, // Deterministic pseudo-random distribution
  initialY: (i * 53) % 100,
  targetX: ((i + 7) * 41) % 100,
  targetY: ((i + 11) * 47) % 100,
  scale: 0.5 + (i % 5) * 0.1,
  duration: 15 + (i % 10) * 2,
}));

// Floating particles for ambient effect
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {PARTICLES.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-primary-200/40 rounded-full"
          initial={{
            x: `${particle.initialX}%`,
            y: `${particle.initialY}%`,
            scale: particle.scale,
          }}
          animate={{
            y: [null, `${particle.targetY}%`],
            x: [null, `${particle.targetX}%`],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function SectionHero() {
  return (
    <section
      className="relative max-md:py-42 md:h-svh flex flex-col items-center text-center justify-center overflow-hidden text-primary-100 group"
      aria-label="Rumi Cafe - Hero Section"
    >
      {/* Background image with enhanced parallax feel */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/images/image-hero.webp"
          alt="Rumi Cafe - Hero Image"
          fill
          priority
          className="object-cover brightness-[0.85] contrast-[1.1] saturate-[1.3] transition-transform duration-1000 ease-out group-hover:scale-105"
        />
      </motion.div>

      {/* Layered gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70 transition-opacity duration-700" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-900/30 via-transparent to-primary-900/30" />

      {/* Radial glow behind content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1.5 }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-500/10 via-transparent to-transparent"
      />

      {/* Floating ambient particles */}
      <FloatingParticles />

      <div className="container-inner flex flex-col items-center space-y-6 relative z-10">
        {/* Badge with glow effect */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
          className="relative z-10 w-fit mx-auto"
        >
          <div className="absolute inset-0 bg-primary-400/30 blur-xl rounded-full scale-150" />
          <div className="relative rounded-full bg-primary-50/95 backdrop-blur-sm px-4 py-1.5 shadow-lg shadow-primary-900/20 border border-primary-200/50">
            <p className="text-primary-600 font-bold text-sm tracking-wide">
              10+ Years of Taste & Community
            </p>
          </div>
        </motion.div>

        {/* Main heading with text shadow for depth */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1, ease: "easeOut" }}
          className="text-[45px]/[52px] md:text-7xl/[80px] max-w-4xl relative text-center font-berkshire drop-shadow-[0_4px_30px_rgba(139,99,57,0.3)]"
        >
          <span className="bg-gradient-to-b from-white via-primary-100 to-primary-200/80 bg-clip-text text-transparent">
            Mediterranean calm in the heart of the city
          </span>
        </motion.h1>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
          className="relative w-24 h-px bg-gradient-to-r from-transparent via-primary-300 to-transparent"
        />

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="text-lg md:text-xl max-w-xl relative text-center mx-auto text-primary-100/90 leading-relaxed"
        >
          Since 2013, Rumi has been a Mediterranean-inspired café where Amman
          gathers for good coffee, tea, and connection.
        </motion.p>

        {/* CTA buttons with enhanced styling */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="flex gap-3 relative z-10 pt-2"
        >
          <Button
            asChild
            size="2xl"
            className="uppercase shadow-lg shadow-primary-900/30 hover:shadow-primary-900/50 transition-shadow"
            variant="static"
          >
            <Link href="#our-story">Our Story</Link>
          </Button>
          <Button
            asChild
            size="2xl"
            variant="static-outline"
            className="uppercase backdrop-blur-sm"
          >
            <Link href="/menu">Our Menu</Link>
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 z-10"
      >
        <span className="text-xs text-primary-200/70 uppercase tracking-widest">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border-2 border-primary-200/40 flex items-start justify-center p-1"
        >
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4], y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-2 bg-primary-200/70 rounded-full"
          />
        </motion.div>
      </motion.div>

      {/* Only for the sake of active items on the header -- see site-header.tsx */}
      <section id="top-sentinel" aria-hidden="true" className="h-px" />
    </section>
  );
}
