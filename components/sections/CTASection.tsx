'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Users, ArrowRight } from 'lucide-react';
import { FadeInText } from '../AnimatedText';

export default function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#0f2433] to-[#1a3a52] relative overflow-hidden">
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundImage: [
            'radial-gradient(circle at 20% 50%, rgba(212, 165, 116, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(212, 165, 116, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(212, 165, 116, 0.1) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <FadeInText delay={0.2}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Join the Movement</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Be part of Africa's leadership transformation. Whether through donations, mentorship, or partnerships, your contribution matters.
            </p>
          </div>
        </FadeInText>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            className="bg-[#1a1f26] p-8 rounded-2xl border border-[#d4a574]/20 hover:border-[#d4a574] transition-all"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, y: -5 }}
          >
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-red-500 to-rose-500 rounded-full flex items-center justify-center mb-6"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Heart size={32} className="text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-4">Support Our Work</h3>
            <p className="text-gray-400 mb-6">
              Your donation enables scholarships, technology infrastructure, and mentorship programs across Africa.
            </p>
            <Link
              href="/get-involved"
              className="inline-flex items-center text-[#d4a574] hover:text-[#e8b86d] font-semibold transition-colors"
            >
              Donate Now
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>

          <motion.div
            className="bg-[#1a1f26] p-8 rounded-2xl border border-[#d4a574]/20 hover:border-[#d4a574] transition-all"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, y: -5 }}
          >
            <motion.div
              className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mb-6"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Users size={32} className="text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-4">Become a Mentor</h3>
            <p className="text-gray-400 mb-6">
              Share your experience and guide emerging leaders. Make a lasting impact on young changemakers.
            </p>
            <Link
              href="/get-involved"
              className="inline-flex items-center text-[#d4a574] hover:text-[#e8b86d] font-semibold transition-colors"
            >
              Apply to Mentor
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}