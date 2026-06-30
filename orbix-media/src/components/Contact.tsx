/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle, Sparkles, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { ContactFormData } from '../types';

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    website: '',
    service: '',
    budget: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; type: 'success' | 'error'; message: string } | null>(null);

  const showToastNotification = (type: 'success' | 'error', message: string) => {
    setToast({ show: true, type, message });
    setTimeout(() => {
      setToast(null);
    }, 6000);
  };

  const validate = (): boolean => {
    const tempErrors: Partial<Record<keyof ContactFormData, string>> = {};
    if (!formData.fullName.trim()) tempErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email';
    }
    if (!formData.phone.trim()) tempErrors.phone = 'Phone number is required';
    if (!formData.companyName.trim()) tempErrors.companyName = 'Company name is required';
    if (!formData.service) tempErrors.service = 'Please select a service domain';
    if (!formData.budget) tempErrors.budget = 'Please select a budget scale';
    if (!formData.message.trim()) tempErrors.message = 'Please provide a small context of your request';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToastNotification('error', 'Please correct the validation errors first.');
      return;
    }

    setIsSubmitting(true);

    // Retrieve environment variables
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    // Detect if credentials are unconfigured or placeholder defaults
    const isMockMode =
      !publicKey ||
      !serviceId ||
      !templateId ||
      publicKey === 'YOUR_EMAILJS_PUBLIC_KEY' ||
      serviceId === 'YOUR_EMAILJS_SERVICE_ID' ||
      templateId === 'YOUR_EMAILJS_TEMPLATE_ID';

    try {
      if (isMockMode) {
        // Simulating highly polished server response for a flawless preview
        console.warn(
          'EmailJS is in MOCK demo mode because VITE_EMAILJS environment variables are not yet configured in Settings. Simulating secure submission...'
        );
        await new Promise((resolve) => setTimeout(resolve, 1800));
        
        showToastNotification(
          'success',
          'Proposal submitted! [Demo Mode] Your request was processed perfectly. Real emails will trigger once EmailJS env keys are added.'
        );
        
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          companyName: '',
          website: '',
          service: '',
          budget: '',
          message: ''
        });
      } else {
        // Actual complete EmailJS submission
        const templateParams = {
          from_name: formData.fullName,
          from_email: formData.email,
          phone: formData.phone,
          company: formData.companyName,
          website: formData.website || 'N/A',
          service_interested: formData.service,
          budget_bracket: formData.budget,
          message: formData.message,
          to_name: 'Orbix Media Admissions Team'
        };

        const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
        
        if (response.status === 200) {
          showToastNotification('success', 'Thank you! Your growth request has been securely sent. An executive will email you within 2 business hours.');
          setFormData({
            fullName: '',
            email: '',
            phone: '',
            companyName: '',
            website: '',
            service: '',
            budget: '',
            message: ''
          });
        } else {
          throw new Error('EmailJS response code unsuccessful');
        }
      }
    } catch (err: any) {
      console.error('Inquiry transmission failed:', err);
      showToastNotification('error', 'Inquiry transmission failed. Please contact us directly at contact@orbixmedia.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 bg-white text-black relative border-b-2 border-black" id="contact">
      {/* Decorative vertical lines */}
      <div className="absolute top-0 left-1/12 w-[1px] h-full bg-black/5 pointer-events-none" />
      <div className="absolute top-0 right-1/12 w-[1px] h-full bg-black/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Context Copywriting & Details */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-gray-500 text-[10px] font-mono font-bold tracking-[0.25em] uppercase mb-4"
            >
              INITIATE YOUR SCALE JOURNEY
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-black uppercase text-black tracking-tight leading-[0.95] mb-6"
            >
              Let's Build Something Amazing Together
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-gray-700 text-sm sm:text-base leading-relaxed mb-10 max-w-md font-medium"
            >
              Ready to grow your business? Complete our secure project proposal form, and a dedicated growth director will audit your profile and prepare a custom growth blueprint.
            </motion.p>

            {/* Structured Contact Details */}
            <div className="flex flex-col gap-6 mb-10" id="contact-info-list">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-black border border-black flex items-center justify-center text-white shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">Business Email</h4>
                  <a href="mailto:agencydmr854@gmail.com" className="text-sm sm:text-base font-black text-black hover:text-brand-green-dark transition-colors mt-0.5 inline-block">
                    agencydmr854@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-black border border-black flex items-center justify-center text-white shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">Direct Hotline</h4>
                  <a href="tel:+18005556729" className="text-sm sm:text-base font-black text-black hover:text-brand-green-dark transition-colors mt-0.5 inline-block">
                    +1 (800) 555-ORBIX (6729)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-black border border-black flex items-center justify-center text-white shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">Global HQ Office</h4>
                  <p className="text-sm sm:text-base font-black text-black mt-0.5 leading-relaxed">
                    Dehradun, Uttarakhand,<br />India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-black border border-black flex items-center justify-center text-white shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">Operating Hours</h4>
                  <p className="text-sm sm:text-base font-black text-black mt-0.5">
                    Monday – Friday: 08:00 – 18:00 (PST)
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Link Icons */}
            <div>
              <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.2em] mb-4 font-bold">
                Follow Orbix Channels
              </h4>
              <div className="flex items-center gap-3">
                {[
                  { icon: Instagram, href: 'https://instagram.com/orbixmedia' },
                  { icon: Linkedin, href: 'https://linkedin.com/company/orbixmedia' },
                  { icon: Twitter, href: 'https://twitter.com/orbixmedia' },
                  { icon: Youtube, href: 'https://youtube.com/orbixmedia' }
                ].map((social, sIdx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={sIdx}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 border-2 border-black bg-white flex items-center justify-center text-black hover:bg-brand-green shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Premium Contact Form */}
          <div className="lg:col-span-7 w-full">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white border-2 border-black p-8 md:p-10 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden"
            >
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" id="lead-form">
                
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono font-bold text-black uppercase tracking-wider">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Richard Hendricks"
                      className={`px-4 py-3 bg-white border-2 ${
                        errors.fullName ? 'border-red-600' : 'border-black'
                      } text-black outline-none text-sm transition-all focus:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]`}
                    />
                    {errors.fullName && <span className="text-[10px] text-red-600 font-mono mt-0.5">{errors.fullName}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono font-bold text-black uppercase tracking-wider">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. richard@piedpiper.com"
                      className={`px-4 py-3 bg-white border-2 ${
                        errors.email ? 'border-red-600' : 'border-black'
                      } text-black outline-none text-sm transition-all focus:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]`}
                    />
                    {errors.email && <span className="text-[10px] text-red-600 font-mono mt-0.5">{errors.email}</span>}
                  </div>
                </div>

                {/* Phone & Company Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono font-bold text-black uppercase tracking-wider">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +1 (555) 019-2834"
                      className={`px-4 py-3 bg-white border-2 ${
                        errors.phone ? 'border-red-600' : 'border-black'
                      } text-black outline-none text-sm transition-all focus:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]`}
                    />
                    {errors.phone && <span className="text-[10px] text-red-600 font-mono mt-0.5">{errors.phone}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono font-bold text-black uppercase tracking-wider">Company Name *</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="e.g. Pied Piper Inc."
                      className={`px-4 py-3 bg-white border-2 ${
                        errors.companyName ? 'border-red-600' : 'border-black'
                      } text-black outline-none text-sm transition-all focus:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]`}
                    />
                    {errors.companyName && <span className="text-[10px] text-red-600 font-mono mt-0.5">{errors.companyName}</span>}
                  </div>
                </div>

                {/* Website (Optional) & Service dropdown Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono font-bold text-black uppercase tracking-wider">
                      Website <span className="text-gray-500 font-normal">(Optional)</span>
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      placeholder="e.g. https://piedpiper.com"
                      className="px-4 py-3 bg-white border-2 border-black text-black outline-none text-sm transition-all focus:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-mono font-bold text-black uppercase tracking-wider">Service Interested In *</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className={`px-4 py-3 bg-white border-2 ${
                        errors.service ? 'border-red-600' : 'border-black'
                      } text-black outline-none text-sm transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]`}
                    >
                      <option value="" disabled className="text-gray-400 bg-white">Select standard service...</option>
                      <option value="Social Media Marketing" className="bg-white text-black">Social Media & Creator Marketing</option>
                      <option value="Video Editing" className="bg-white text-black">Video Editing</option>
                      <option value="Paid Advertising" className="bg-white text-black">Paid Advertising (Meta & Google Ads)</option>
                      <option value="SEO Optimization" className="bg-white text-black">Search Engine Optimization (SEO)</option>
                      <option value="Website design & Dev" className="bg-white text-black">Website Design & Custom Dev</option>
                      <option value="Branding & Identity" className="bg-white text-black">Branding & Identity Overhauls</option>
                      <option value="AI Automation Workflow" className="bg-white text-black">AI Workflow Automation & Chatbots</option>
                      <option value="Holistic Omnichannel Strategy" className="bg-white text-black">Omnichannel Digital Strategy</option>
                    </select>
                    {errors.service && <span className="text-[10px] text-red-600 font-mono mt-0.5">{errors.service}</span>}
                  </div>
                </div>

                {/* Budget Range Dropdown */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono font-bold text-black uppercase tracking-wider">Monthly Budget Bracket *</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className={`px-4 py-3 bg-white border-2 ${
                      errors.budget ? 'border-red-600' : 'border-black'
                    } text-black outline-none text-sm transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]`}
                  >
                    <option value="" disabled className="text-gray-400 bg-white">Select monthly ad/service budget...</option>
                    <option value="1,000 INR – 5,000 INR" className="bg-white text-black">1,000 INR – 5,000 INR / month</option>
                    <option value="5,000 INR – 10,000 INR" className="bg-white text-black">5,000 INR – 10,000 INR / month</option>
                    <option value="10,000 INR+" className="bg-white text-black">10,000 INR+ / month</option>
                  </select>
                  {errors.budget && <span className="text-[10px] text-red-600 font-mono mt-0.5">{errors.budget}</span>}
                </div>

                {/* Message TextArea */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono font-bold text-black uppercase tracking-wider">Brief Message / Goals *</label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your brand challenges, scaling goals, or specific features required..."
                    className={`px-4 py-3 bg-white border-2 ${
                      errors.message ? 'border-red-600' : 'border-black'
                    } text-black outline-none text-sm transition-all focus:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)] resize-none`}
                  />
                  {errors.message && <span className="text-[10px] text-red-600 font-mono mt-0.5">{errors.message}</span>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-brand-green hover:text-black transition-all border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Transmitting secure inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message & Book Audit</span>
                      <Send className="w-4.5 h-4.5" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Embedded High-Fidelity Toast Notification Layer */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-6 right-6 z-50 p-4 border-2 border-black bg-white flex items-start gap-3.5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-sm"
            id="toast-notification-banner"
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-brand-green-dark shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            )}
            <div>
              <h4 className="font-display font-black uppercase text-xs tracking-wider text-black">
                {toast.type === 'success' ? 'Proposal Transmitted' : 'Submission Error'}
              </h4>
              <p className="text-[11px] text-gray-700 mt-1 leading-relaxed font-bold">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => setToast(null)}
              className="text-black hover:bg-gray-100 font-mono text-xs px-1.5 border border-black"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
