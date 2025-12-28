'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Globe, Lightbulb, Target, ArrowRight } from 'lucide-react';
import { FadeInText } from '../AnimatedText';

export default function ProgramPreview() {
  const featuredPrograms = [
    {
      icon: Globe,
      title: 'Bridging Leadership Gaps',
      description: 'Identifying and nurturing high-potential youth across Africa',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Lightbulb,
      title: 'Leadership Incubation',
      description: 'Pairing emerging leaders with experienced mentors',
      gradient: 'from-amber-500 to-orange-500',
    },
    {
      icon: Target,
      title: 'The 3D Principle',
      description: 'Discover, Develop, Deploy — our core methodology',
      gradient: 'from-indigo-500 to-blue-500',
    },
  ];

  return (
    <section className="py-20 bg-[#0a0e12] relative overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(212, 165, 116, 0.5) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
        animate={{ backgroundPosition: ['0px 0px', '40px 40px'] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <FadeInText delay={0.2}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">How We Develop Leaders</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Our programs are built around the 3D Principle—a holistic framework for developing leaders who are equipped intellectually, morally, and practically.
            </p>
          </div>
        </FadeInText>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featuredPrograms.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={index}
                className="bg-[#1a1f26] rounded-xl overflow-hidden border border-[#d4a574]/20 hover:border-[#d4a574] transition-all group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <div className={`bg-gradient-to-br ${program.gradient} p-8 relative overflow-hidden`}>
                  <motion.div
                    className="absolute inset-0 bg-white/10"
                    animate={{ scale: [1, 1.5, 1], opacity: [0, 0.3, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <motion.div
                    className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto relative z-10"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon size={32} className="text-white" />
                  </motion.div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#d4a574] transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-gray-400">{program.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <FadeInText delay={0.5}>
          <div className="text-center">
            <Link
              href="/programs"
              className="group inline-flex items-center bg-gradient-to-r from-[#d4a574] to-[#e8b86d] hover:from-[#e8b86d] hover:to-[#d4a574] text-black px-8 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-2xl text-lg"
            >
              View All Programs
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={24} />
            </Link>
          </div>
        </FadeInText>
      </div>
    </section>
  );
}