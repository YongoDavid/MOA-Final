'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Users, Handshake, UserPlus, ArrowRight, CheckCircle, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteContent } from '@/components/data/content';
import { FadeInText, StaggerText } from '@/components/AnimatedText';

export default function GetInvolved() {
  const { funding } = siteContent;

  const ways = [
    {
      icon: Heart,
      title: "Support Our Work",
      subtitle: "Make a Donation",
      description: "Your financial support enables us to provide scholarships for underprivileged youth, expand technology infrastructure, scale mentorship programs across new regions, and develop world-class curriculum and resources.",
      benefits: [
        "Provide scholarships for underprivileged youth",
        "Expand technology infrastructure",
        "Scale mentorship programs across new regions",
        "Develop world-class curriculum and resources"
      ],
      cta: "Donate Now",
      color: "from-red-500 to-rose-500"
    },
    {
      icon: Users,
      title: "Become a Mentor",
      subtitle: "Share Your Experience",
      description: "Our mentors are the heart of our work. If you have experience in leadership, governance, entrepreneurship, or any field where you can guide emerging leaders, we invite you to join our mentorship network.",
      benefits: [
        "Flexible time commitment",
        "One-time workshops or year-long relationships",
        "Make a lasting impact on young leaders",
        "Join a network of changemakers"
      ],
      cta: "Apply to Mentor",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Handshake,
      title: "Partner With Us",
      subtitle: "Institutional Partnerships",
      description: "We collaborate with governments, corporations, foundations, educational institutions, and NGOs to expand our impact through co-developing programs, sponsoring cohorts, and providing expertise.",
      benefits: [
        "Co-develop leadership programs",
        "Sponsor cohorts of young leaders",
        "Provide technical expertise or training",
        "Host mentorship exchanges"
      ],
      cta: "Explore Partnership",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: UserPlus,
      title: "Volunteer",
      subtitle: "Give Your Time",
      description: "We welcome volunteers to support program coordination, content creation, event planning, and administrative tasks. Every contribution helps us reach more youth across Africa.",
      benefits: [
        "Program coordination and logistics",
        "Content creation and communications",
        "Event planning and facilitation",
        "Administrative support"
      ],
      cta: "Sign Up to Volunteer",
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0a0e12] via-[#0f1419] to-[#1a1f26] text-white py-20 relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 opacity-10"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 30, repeat: Infinity }}
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(212, 165, 116, 0.5) 2px, transparent 2px)',
            backgroundSize: '40px 40px'
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <FadeInText delay={0.2}>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                <StaggerText text="Join the Movement" />
              </h1>
            </FadeInText>
            <FadeInText delay={0.4}>
              <p className="text-xl text-gray-400">
                Building Africa's next generation of leaders requires collective effort. Whether you're a donor, partner organization, mentor, or volunteer, there's a place for you in this mission.
              </p>
            </FadeInText>
          </div>
        </div>
      </section>

      {/* Ways to Get Involved */}
      <section className="py-20 bg-[#0f1419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {ways.map((way, index) => {
              const Icon = way.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-[#1a1f26] rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className={`bg-gradient-to-br ${way.color} p-8 text-white`}>
                    <motion.div 
                      className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon size={32} />
                    </motion.div>
                    <h2 className="text-3xl font-bold mb-2">{way.title}</h2>
                    <p className="text-lg opacity-90">{way.subtitle}</p>
                  </div>
                  
                  <div className="p-8">
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {way.description}
                    </p>
                    
                    <div className="space-y-3 mb-8">
                      {way.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start space-x-3">
                          <CheckCircle size={20} className="text-[#d4a574] flex-shrink-0 mt-1" />
                          <span className="text-gray-300">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    
                    <Link
                      href="/contact"
                      className={`inline-flex items-center bg-gradient-to-r ${way.color} text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity`}
                    >
                      {way.cta}
                      <ArrowRight size={20} className="ml-2" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Funding Information */}
      <section className="py-20 bg-[#0a0e12]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInText delay={0.2}>
            <div className="text-center mb-12">
              <motion.div 
                className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#d4a574] to-[#e8b86d] rounded-full mb-6"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <DollarSign size={32} className="text-black" />
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Transparency & Accountability</h2>
            </div>
          </FadeInText>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              className="bg-[#1a1f26] p-8 rounded-xl border border-[#d4a574]/20"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">Sources of Income</h3>
              <p className="text-gray-300 leading-relaxed">{funding.sources}</p>
            </motion.div>
            
            <motion.div 
              className="bg-[#1a1f26] p-8 rounded-xl border border-[#d4a574]/20"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-2xl font-bold text-white mb-4">Use of Funds</h3>
              <p className="text-gray-300 leading-relaxed">{funding.usage}</p>
            </motion.div>
          </div>

          <FadeInText delay={0.6}>
            <div className="mt-12 text-center">
              <p className="text-gray-400 italic">
                "We are committed to the highest standards of financial integrity and regularly report on our impact to all stakeholders."
              </p>
            </div>
          </FadeInText>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-[#d4a574] to-[#e8b86d]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-black opacity-90 mb-8">
            Every contribution, whether time, expertise, or resources, helps us raise the next generation of African leaders.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center bg-black hover:bg-gray-900 text-white px-10 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl text-lg"
          >
            Get in Touch Today
            <ArrowRight size={24} className="ml-3" />
          </Link>
        </div>
      </section>
    </div>
  );
}