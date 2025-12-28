'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Users, MapPin, TrendingUp } from 'lucide-react';
import { siteContent } from '../data/content';
import { TypewriterText, FadeInText } from '../AnimatedText';
import Image from "next/image";

export default function Hero() {
  const { stats } = siteContent;

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#0a0e12] via-[#0f1419] to-[#1a1f26] text-white overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 right-20 w-72 h-72 bg-[#d4a574]/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-96 h-96 bg-[#e8b86d]/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#d4a574] rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <FadeInText delay={0.2}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <TypewriterText
                  text="Building Africa's"
                  className="block text-white"
                />
                <span className="block bg-gradient-to-r from-[#d4a574] to-[#e8b86d] bg-clip-text text-transparent mt-2">
                  Next Leaders
                </span>
              </h1>
            </FadeInText>

            <FadeInText delay={0.6}>
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
                African youths are at the forefront of governance and leadership,
                shaping policies, promoting transparency, and building resillient
                societies that reflect the aspirations of thier communities for
                equality, prosperity and justice.
              </p>
            </FadeInText>

            <FadeInText delay={0.8}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/programs"
                  className="group inline-flex items-center justify-center bg-gradient-to-r from-[#d4a574] to-[#e8b86d] hover:from-[#e8b86d] hover:to-[#d4a574] text-black px-8 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-2xl text-lg"
                >
                  Explore Our Programs
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={24} />
                </Link>
                <Link
                  href="/get-involved"
                  className="inline-flex items-center justify-center bg-transparent border-2 border-[#d4a574] hover:bg-[#d4a574]/10 text-white px-8 py-4 rounded-lg font-semibold transition-all text-lg"
                >
                  Partner With Us
                </Link>
              </div>
            </FadeInText>

            {/* <FadeInText delay={1}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + index * 0.1 }}
                  >
                    <div className="text-2xl md:text-3xl font-bold text-[#d4a574]">{stat.number}</div>
                    <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </FadeInText> */}
          </div>

          <FadeInText delay={0.4} className="relative">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/MOA5.jpg"
                  alt="Young African leader"
                  className="w-full h-full object-cover"
                />
              </div>

              <motion.div
                className="absolute -bottom-6 -right-6 bg-gradient-to-br from-[#d4a574] to-[#e8b86d] p-6 rounded-xl shadow-2xl"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 }}
              >
                <div className="text-black font-bold text-lg">Empowering Youths</div>
                <div className="text-black/80 text-sm">Across the world</div>
              </motion.div>

              {/* Decorative circles */}
              <motion.div
                className="absolute -top-4 -left-4 w-20 h-20 border-4 border-[#d4a574] rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute -bottom-4 -right-4 w-16 h-16 border-4 border-[#e8b86d] rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              />
            </motion.div>
          </FadeInText>
        </div>
      </div>
    </section>
  );
}