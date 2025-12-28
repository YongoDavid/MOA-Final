'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Users, Book, Laptop } from 'lucide-react';
import { siteContent } from '../data/content';
import { FadeInText } from '../AnimatedText';

export default function MissionStatement() {
  const { mission } = siteContent;

  const pillars = [
    { icon: Users, title: 'Mentorship', description: 'One-on-one guidance from experienced leaders' },
    { icon: Book, title: 'Education', description: 'Values-based leadership curriculum' },
    { icon: Laptop, title: 'Technology', description: 'Digital platforms for global reach' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#0f1419] to-[#1a1f26] relative overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-5"
        animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, rgba(212, 165, 116, 0.5) 0px, transparent 10px)',
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <FadeInText delay={0.2}>
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#d4a574] to-[#e8b86d] rounded-full mb-8"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <Target size={40} className="text-black" />
          </motion.div>
        </FadeInText>

        <FadeInText delay={0.3}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Our Mission</h2>
        </FadeInText>

        <FadeInText delay={0.4}>
          <p className="text-xl text-gray-300 leading-relaxed mb-12">{mission}</p>
        </FadeInText>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={index}
                className="bg-[#1a1f26] p-8 rounded-xl border border-[#d4a574]/20 hover:border-[#d4a574] transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <motion.div
                  className="w-16 h-16 bg-gradient-to-br from-[#d4a574] to-[#e8b86d] rounded-full flex items-center justify-center mb-4 mx-auto"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon size={32} className="text-black" />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2">{pillar.title}</h3>
                <p className="text-gray-400">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
