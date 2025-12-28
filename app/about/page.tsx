'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Heart,
  Star,
  Users,
  CheckCircle,
  Zap,
  Target
} from 'lucide-react';

import { siteContent } from '@/components/data/content';
import { FadeInText, StaggerText } from '@/components/AnimatedText';
import ImageCarousel from '@/components/ImageCarousel';

const iconMap: Record<string, any> = {
  Shield,
  Heart,
  Star,
  Users,
  CheckCircle,
  Zap,
  Target
};

export default function About() {
  const {
    organization,
    preamble,
    vision,
    mission,
    values,
    objectives,
    stats
  } = siteContent;

  const carouselImages = [
    {
      src: '/images/MOA1.jpg',
      alt: 'African youth in leadership training',
      caption: 'Empowering the next generation of leaders'
    },
    {
      src: '/images/MOA2.jpg',
      alt: 'Mentorship session',
      caption: 'One-on-one mentorship programs'
    },
    {
      src: '/images/MOA4.jpg',
      alt: 'Team collaboration',
      caption: 'Building Pan-African networks'
    },
    {
      src: '/images/MOA6.jpg',
      alt: 'Team collaboration',
      caption: 'Building Pan-African networks'
    },
    {
      src: '/images/MOA7.jpg',
      alt: 'Team collaboration',
      caption: 'Building Pan-African networks'
    },
    {
      src: '/images/MOA8.jpg',
      alt: 'Team collaboration',
      caption: 'Building Pan-African networks'
    },
    {
      src: '/images/MOA9.jpg',
      alt: 'Team collaboration',
      caption: 'Building Pan-African networks'
    },
    {
      src: '/images/MOA10.jpg',
      alt: 'Team collaboration',
      caption: 'Building Pan-African networks'
    },
    {
      src: '/images/MOA11.jpg',
      alt: 'Team collaboration',
      caption: 'Building Pan-African networks'
    },
    {
      src: '/images/MOA12.jpg',
      alt: 'Team collaboration',
      caption: 'Building Pan-African networks'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0a0e12] via-[#0f1419] to-[#1a1f26] text-white py-20 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(212, 165, 116, 0.5) 2px, transparent 2px)',
            backgroundSize: '50px 50px'
          }}
        />

        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <FadeInText delay={0.2}>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                <StaggerText text="About Our Foundation" />
              </h1>
            </FadeInText>

            <FadeInText delay={0.4}>
              <p className="text-xl text-gray-400">
                {organization.tagline}
              </p>
            </FadeInText>
          </div>
        </div>
      </section>

      {/* Preamble */}
      <section className="py-20 bg-[#0f1419]">
        <div className="max-w-5xl mx-auto px-4">
          <FadeInText delay={0.2}>
            <div className="bg-[#1a1f26] rounded-2xl p-8 border border-[#d4a574]/20">
              <motion.div
                className="w-16 h-16 bg-gradient-to-br from-[#d4a574] to-[#e8b86d] rounded-full flex items-center justify-center mb-6 mx-auto"
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              >
                <Target size={32} className="text-black" />
              </motion.div>

              <h2 className="text-3xl font-bold text-center mb-6">
                Our Commitment
              </h2>

              <p className="text-gray-300 text-lg leading-relaxed text-center">
                {preamble}
              </p>
            </div>
          </FadeInText>
        </div>
      </section>

      {/* Organization Details */}
      <section className="py-20 bg-[#0a0e12]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeInText delay={0.2}>
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Who We Are
                  </h2>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {organization.name} is a Pan-African not-for-profit and
                    non-political organization committed to raising ethical,
                    service-driven leaders across the continent.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      className="bg-[#1a1f26] p-6 rounded-xl border border-[#d4a574]/20"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="text-3xl font-bold text-[#d4a574] mb-2">
                        {stat.number}
                      </div>
                      <div className="text-gray-400 text-sm">
                        {stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeInText>

            <FadeInText delay={0.4}>
              <div className="h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <ImageCarousel images={carouselImages} />
              </div>
            </FadeInText>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-[#0f1419]">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <motion.div
            className="bg-[#1a1f26] p-8 rounded-2xl border border-[#d4a574]/20"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-5xl mb-6">🔭</div>
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="text-gray-300">{vision}</p>
          </motion.div>

          <motion.div
            className="bg-[#1a1f26] p-8 rounded-2xl border border-[#d4a574]/20"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-5xl mb-6">🎯</div>
            <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
            <p className="text-gray-300">{mission}</p>
          </motion.div>
        </div>
      </section>

      {/* Objectives */}
      <section className="py-20 bg-[#0a0e12]">
        <div className="max-w-5xl mx-auto px-4">
          <FadeInText delay={0.2}>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our Objectives
              </h2>
              <p className="text-xl text-gray-400">
                What we aim to achieve
              </p>
            </div>
          </FadeInText>

          <div className="grid md:grid-cols-2 gap-4">
            {objectives.map((objective, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-3 bg-[#1a1f26] p-4 rounded-lg border border-[#d4a574]/20"
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <CheckCircle
                  size={20}
                  className="text-[#d4a574] mt-1"
                />
                <span className="text-gray-300">{objective}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
