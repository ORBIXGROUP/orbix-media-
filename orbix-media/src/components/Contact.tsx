/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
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
    timeline: '',
    consent: false,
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
    if (!formData.service) tempErrors.service = 'Please select a service domain';
    if (!formData.message.trim()) tempErrors.message = 'Please provide a small context of your request';
    if (!formData.consent) tempErrors.consent = 'Please confirm that we may respond to your inquiry';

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

  const handleConsentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, consent: event.target.checked }));
    if (errors.consent) setErrors((prev) => ({ ...prev, consent: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToastNotification('error', 'Please correct the validation errors first.');
      return;
    }

    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    if (!publicKey || !serviceId || !templateId) {
      showToastNotification('error', 'The email form is not connected yet. Please email agencydmr854@gmail.com directly.');
      return;
    }

    setIsSubmitting(true);
    try {
      const templateParams = {
        from_name: formData.fullName.trim(),
        from_email: formData.email.trim(),
        reply_to: formData.email.trim(),
        to_email: 'agencydmr854@gmail.com',
        phone: formData.phone.trim() || 'Not provided',
        company: formData.companyName.trim() || 'Not provided',
        website: formData.website.trim() || 'Not provided',
        service_interested: formData.service,
        budget_bracket: formData.budget || 'Not specified (INR)',
        timeline: formData.timeline || 'Not specified',
        consent_confirmed: formData.consent ? 'Yes' : 'No',
        message: formData.message.trim(),
        to_name: 'Orbix Media'
      };

      const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      if (response.status !== 200) throw new Error('EmailJS rejected the inquiry');

      showToastNotification('success', 'Thanks for getting in touch. Your inquiry has been sent successfully.');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        companyName: '',
        website: '',
        service: '',
        budget: '',
        timeline: '',
        consent: false,
        message: ''
      });
    } catch (error) {
      console.error('Inquiry transmission failed:', error);
      showToastNotification('error', 'We could not send your inquiry. Please email agencydmr854@gmail.com directly.');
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
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest">Global HQ Office</h4>
                  <p className="text-sm sm:text-base font-black text-black mt-0.5 leading-relaxed">
                    Dehradun, Uttarakhand,<br />India
                  </p>
                </div>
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
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" id="lead-form" aria-label="Project inquiry form">
                
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="fullName" className="text-xs font-mono font-bold text-black uppercase tracking-wider">Full Name *</label>
                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      required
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
                    <label htmlFor="email" className="text-xs font-mono font-bold text-black uppercase tracking-wider">Email Address *</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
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

                {/* Optional company and phone details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-xs font-mono font-bold text-black uppercase tracking-wider">Phone Number <span className="text-gray-500 font-normal">(Optional)</span></label>
                    <input
                      id="phone"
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
                    <label htmlFor="companyName" className="text-xs font-mono font-bold text-black uppercase tracking-wider">Company Name <span className="text-gray-500 font-normal">(Optional)</span></label>
                    <input
                      id="companyName"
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
                    <label htmlFor="website" className="text-xs font-mono font-bold text-black uppercase tracking-wider">
                      Website <span className="text-gray-500 font-normal">(Optional)</span>
                    </label>
                    <input
                      id="website"
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      placeholder="e.g. https://piedpiper.com"
                      className="px-4 py-3 bg-white border-2 border-black text-black outline-none text-sm transition-all focus:bg-gray-50 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="service" className="text-xs font-mono font-bold text-black uppercase tracking-wider">Service Interested In *</label>
                    <select
                      id="service"
                      name="service"
                      required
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

                {/* Budget and timeline are optional, with every budget range explicitly in INR */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="budget" className="text-xs font-mono font-bold text-black uppercase tracking-wider">
                      Monthly Budget — INR <span className="text-gray-500 font-normal">(Optional)</span>
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="px-4 py-3 bg-white border-2 border-black text-black outline-none text-sm transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]"
                    >
                      <option value="" className="text-gray-400 bg-white">Select an INR budget...</option>
                      <option value="Under INR 5,000" className="bg-white text-black">Under ₹5,000 / month</option>
                      <option value="INR 5,000–15,000" className="bg-white text-black">₹5,000–₹15,000 / month</option>
                      <option value="INR 15,000–50,000" className="bg-white text-black">₹15,000–₹50,000 / month</option>
                      <option value="INR 50,000+" className="bg-white text-black">₹50,000+ / month</option>
                      <option value="Discuss budget" className="bg-white text-black">Let&apos;s discuss</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="timeline" className="text-xs font-mono font-bold text-black uppercase tracking-wider">
                      Timeline <span className="text-gray-500 font-normal">(Optional)</span>
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="px-4 py-3 bg-white border-2 border-black text-black outline-none text-sm transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)]"
                    >
                      <option value="">When are you looking to start?</option>
                      <option value="As soon as possible">As soon as possible</option>
                      <option value="Within one month">Within one month</option>
                      <option value="1–3 months">1–3 months</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                {/* Message TextArea */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-xs font-mono font-bold text-black uppercase tracking-wider">Brief Message / Goals *</label>
                    <textarea
                      id="message"
                      name="message"
                      required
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

                <div className="flex flex-col gap-2">
                  <label htmlFor="consent" className="flex items-start gap-3 text-xs leading-5 text-gray-700">
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      required
                      checked={formData.consent}
                      onChange={handleConsentChange}
                      aria-describedby={errors.consent ? 'consent-error' : undefined}
                      className="mt-1 h-4 w-4 shrink-0 accent-black"
                    />
                    <span>I agree that Orbix Media may use these details to respond to my inquiry.</span>
                  </label>
                  {errors.consent && <span id="consent-error" className="text-[10px] text-red-600 font-mono">{errors.consent}</span>}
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
            role={toast.type === 'error' ? 'alert' : 'status'}
            aria-live={toast.type === 'error' ? 'assertive' : 'polite'}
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
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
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
