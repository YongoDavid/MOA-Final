'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteContent } from '@/components/data/content';
import { FadeInText, StaggerText } from '@/components/AnimatedText';

export default function Contact() {
  const { organization } = siteContent;
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    organization: '',
    reason: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({
      fullName: '',
      email: '',
      organization: '',
      reason: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0a0e12] via-[#0f1419] to-[#1a1f26] text-white py-20 relative overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#d4a574] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              scale: [0, 1, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <FadeInText delay={0.2}>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                <StaggerText text="Let's Connect" />
              </h1>
            </FadeInText>
            <FadeInText delay={0.4}>
              <p className="text-xl text-gray-400">
                Whether you're interested in our programs, seeking partnership opportunities, or want to support our mission, we'd love to hear from you.
              </p>
            </FadeInText>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-[#0f1419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <FadeInText delay={0.2}>
                <h2 className="text-3xl font-bold text-white mb-8">Get in Touch</h2>
              </FadeInText>
              
              <div className="space-y-6 mb-10">
                {[
                  { icon: MapPin, title: 'Office Address', content: `${organization.address.street}\n${organization.address.city}\n${organization.address.country}`, isMultiline: true },
                  { icon: Mail, title: 'Email', content: organization.contact.email, isLink: true },
                  { icon: Phone, title: 'Phone', content: organization.contact.phone }
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={i}
                      className="flex items-start space-x-4"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      whileHover={{ x: 5 }}
                    >
                      <motion.div 
                        className="w-12 h-12 bg-gradient-to-br from-[#d4a574] to-[#e8b86d] rounded-full flex items-center justify-center flex-shrink-0"
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Icon size={24} className="text-black" />
                      </motion.div>
                      <div>
                        <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                        {item.isLink ? (
                          <a href={`mailto:${item.content}`} className="text-[#d4a574] hover:text-[#e8b86d] transition-colors">
                            {item.content}
                          </a>
                        ) : (
                          <p className="text-gray-400 whitespace-pre-line">{item.content}</p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <FadeInText delay={0.6}>
                <div>
                  <h3 className="font-semibold text-white mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    {[
                      { icon: Instagram, url: `https://instagram.com/${organization.social.instagram.replace('@', '')}` },
                      { icon: Linkedin, url: `https://linkedin.com/company/${organization.social.linkedin}` }
                    ].map((social, i) => {
                      const Icon = social.icon;
                      return (
                        <motion.a
                          key={i}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 bg-[#1a1f26] rounded-full flex items-center justify-center border border-[#d4a574]/20 hover:border-[#d4a574] text-[#d4a574] transition-all"
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Icon size={24} />
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              </FadeInText>

              <motion.div 
                className="mt-10 bg-[#1a1f26] rounded-xl border border-[#d4a574]/20 p-4 overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
              >
                <div className="aspect-video bg-[#0a0e12] rounded-lg flex items-center justify-center">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <MapPin size={48} className="text-[#d4a574]" />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              className="bg-[#1a1f26] rounded-2xl border border-[#d4a574]/20 p-8"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <FadeInText delay={0.2}>
                <h2 className="text-2xl font-bold text-white mb-6">Send Us a Message</h2>
              </FadeInText>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#0a0e12] border border-[#d4a574]/20 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-[#d4a574] outline-none transition text-white"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#0a0e12] border border-[#d4a574]/20 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-[#d4a574] outline-none transition text-white"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="organization" className="block text-sm font-semibold text-gray-300 mb-2">
                    Organization (Optional)
                  </label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#0a0e12] border border-[#d4a574]/20 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-[#d4a574] outline-none transition text-white"
                    placeholder="Your Company/Organization"
                  />
                </div>

                <div>
                  <label htmlFor="reason" className="block text-sm font-semibold text-gray-300 mb-2">
                    Reason for Contact *
                  </label>
                  <select
                    id="reason"
                    name="reason"
                    required
                    value={formData.reason}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#0a0e12] border border-[#d4a574]/20 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-[#d4a574] outline-none transition text-white"
                  >
                    <option value="">Select a reason</option>
                    <option value="general">General Inquiry</option>
                    <option value="partnership">Partnership</option>
                    <option value="donation">Donation</option>
                    <option value="mentorship">Mentorship</option>
                    <option value="volunteer">Volunteer</option>
                    <option value="media">Media</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 bg-[#0a0e12] border border-[#d4a574]/20 rounded-lg focus:ring-2 focus:ring-[#d4a574] focus:border-[#d4a574] outline-none transition resize-none text-white"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#d4a574] to-[#e8b86d] hover:from-[#e8b86d] hover:to-[#d4a574] text-black px-8 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-2xl flex items-center justify-center group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message
                  <Send size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}