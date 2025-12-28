'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Lightbulb, Network, Users, Heart, Target, Smartphone, Award, TrendingUp, Search, Wrench, Rocket } from 'lucide-react';
import { programs, threeDPrinciple } from '@/components/data/programs';
import { FadeInText, StaggerText } from '@/components/AnimatedText';

const iconMap: Record<string, any> = {
  Globe, Lightbulb, Network, Users, Heart, Target, Smartphone, Award, TrendingUp, Search, Wrench, Rocket
};

export default function Programs() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0a0e12] via-[#0f1419] to-[#1a1f26] text-white py-20 relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 opacity-10"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          style={{
            backgroundImage: 'conic-gradient(from 0deg, rgba(212, 165, 116, 0.3), transparent, rgba(212, 165, 116, 0.3))',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <FadeInText delay={0.2}>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                <StaggerText text="How We Build Leaders" />
              </h1>
            </FadeInText>
            <FadeInText delay={0.4}>
              <p className="text-xl text-gray-400">
                Our programs are designed around the 3D Principle — a holistic framework for developing leaders who are equipped intellectually, morally, and practically.
              </p>
            </FadeInText>
          </div>
        </div>
      </section>

      {/* 3D Principle Section */}
      <section className="py-20 bg-gradient-to-br from-[#0f1419] to-[#1a1f26] relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 opacity-5"
          animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, rgba(212, 165, 116, 0.5) 0px, transparent 10px, transparent 20px, rgba(212, 165, 116, 0.5) 30px)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <FadeInText delay={0.2}>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#d4a574] to-[#e8b86d] bg-clip-text text-transparent mb-4">
                The 3D Principle
              </h2>
              <p className="text-xl text-gray-400">Our foundational framework for leadership development</p>
            </div>
          </FadeInText>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.values(threeDPrinciple).map((principle, index) => {
              const Icon = iconMap[principle.icon];
              return (
                <motion.div
                  key={index}
                  className="bg-[#1a1f26] rounded-xl p-8 border border-[#d4a574]/20 hover:border-[#d4a574] transition-all group"
                  initial={{ opacity: 0, y: 50, rotateY: -20 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-br from-[#d4a574] to-[#e8b86d] rounded-full flex items-center justify-center mb-6 mx-auto"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon size={32} className="text-black" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white text-center mb-4 group-hover:text-[#d4a574] transition-colors">
                    {principle.title}
                  </h3>
                  <p className="text-gray-400 text-center leading-relaxed">{principle.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Programs */}
      <section className="py-20 bg-[#0a0e12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInText delay={0.2}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                <StaggerText text="Our 9 Core Programs" />
              </h2>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Each program addresses critical gaps in youth leadership development while fostering Pan-African solidarity
              </p>
            </div>
          </FadeInText>

          <div className="space-y-12">
            {programs.map((program, index) => {
              const Icon = iconMap[program.icon];
              const isEven = index % 2 === 0;
              
              return (
                <motion.div
                  key={program.id}
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center bg-[#1a1f26] rounded-2xl border border-[#d4a574]/20 overflow-hidden group hover:border-[#d4a574] transition-all`}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    className={`lg:w-1/3 p-12 bg-gradient-to-br ${program.color} flex flex-col items-center justify-center text-white relative overflow-hidden`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-white/10"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0, 0.5, 0],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <motion.div 
                      className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6 relative z-10"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon size={40} />
                    </motion.div>
                    <div className="text-6xl font-bold opacity-50 mb-2 relative z-10">{String(program.id).padStart(2, '0')}</div>
                    <div className="text-sm font-semibold text-center relative z-10">Program {program.id} of 9</div>
                  </motion.div>

                  <div className="lg:w-2/3 p-8 lg:p-12">
                    <motion.h3 
                      className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-[#d4a574] transition-colors"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                    >
                      {program.title}
                    </motion.h3>
                    
                    <div className="space-y-4">
                      {[
                        { label: 'The Challenge', content: program.challenge },
                        { label: 'Our Approach', content: program.approach },
                        { label: 'Impact', content: program.impact }
                      ].map((section, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                        >
                          <h4 className="font-semibold text-[#d4a574] mb-2">{section.label}</h4>
                          <p className="text-gray-400">{section.content}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#0f2433] to-[#1a3a52] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Make an Impact?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Whether you're a youth seeking mentorship or an organization looking to partner, we're here to help you grow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-[#d4a574] hover:bg-[#c49660] text-[#0f2433] px-8 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl"
            >
              Apply for Mentorship
            </a>
            <a
              href="/contact"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-[#0f2433] px-8 py-4 rounded-lg font-semibold transition-all"
            >
              Partner With Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}