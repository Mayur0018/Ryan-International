import React, { useState } from 'react';
import Container from '../Container/Container';
import { Phone, Mail, ArrowRight, User, MessageSquare, CheckCircle, Send, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';

const CTA = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const filteredValue = name === 'name'
      ? value.replace(/[^a-zA-Z ]/g, '').replace(/\s{2,}/g, ' ')
      : name === 'phone'
        ? value.replace(/\D/g, '').slice(0, 15)
        : name === 'email'
          ? value.toLowerCase()
          : value;

    setFormData({ ...formData, [name]: filteredValue });
  };

  const handlePhonePaste = (e) => {
    e.preventDefault();
    const pastedPhone = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 15);
    setFormData((currentFormData) => ({ ...currentFormData, phone: pastedPhone }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const phoneInput = e.currentTarget.elements.phone;
    const trimmedFormData = {
      ...formData,
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim().toLowerCase(),
      message: formData.message.trim(),
    };

    if (
      !trimmedFormData.name ||
      !/^[a-zA-Z]+(?: [a-zA-Z]+)*$/.test(trimmedFormData.name) ||
      !/^\d{10,15}$/.test(trimmedFormData.phone) ||
      !/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(trimmedFormData.email) ||
      !trimmedFormData.message
    ) {
      phoneInput.setCustomValidity(
        /^\d{10,15}$/.test(trimmedFormData.phone)
          ? ''
          : 'Please enter a valid phone number with 10 to 15 digits.'
      );
      e.currentTarget.reportValidity();
      return;
    }

    phoneInput.setCustomValidity('');

    setIsSubmitting(true);

    const templateParams = {
      name: trimmedFormData.name,
      email: trimmedFormData.email,
      phone: trimmedFormData.phone,
      phone_number: trimmedFormData.phone,
      phoneNumber: trimmedFormData.phone,
      user_phone: trimmedFormData.phone,
      message: trimmedFormData.message,
      title: `New Enquiry from ${trimmedFormData.name}`,
      time: new Date().toLocaleString(),
    };

    // Please replace 'YOUR_TEMPLATE_ID' with your actual EmailJS Template ID
    emailjs.send(
      'service_0dpjr7b',
      'template_uj7inqb',
      templateParams,
      'dSOPLogxNodMxv5AJ'
    )
      .then((response) => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({ name: '', phone: '', email: '', message: '' });
        }, 4000);
      })
      .catch((error) => {
        setIsSubmitting(false);
        console.error('EmailJS error:', error);
        // Fallback if network fails
        const subject = `Enquiry from ${trimmedFormData.name}`;
        const body = `Name: ${trimmedFormData.name}%0D%0APhone: ${trimmedFormData.phone}%0D%0AEmail: ${trimmedFormData.email}%0D%0A%0D%0AMessage:%0D%0A${trimmedFormData.message}`;
        window.location.href = `mailto:theryan0007@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
      });
  };

  const handleWhatsApp = () => {
    const text = `Hi, I'm ${formData.name || 'interested'}. ${formData.message || 'I would like to enquire about your products/services.'}`;
    window.open(`https://wa.me/918799600155?text=${encodeURIComponent(text)}`, '_blank');
  };

  const inputBaseClass = "w-full px-4 h-[48px] bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#94A3B8] border border-[rgba(0,0,0,0.08)] focus:outline-none focus:border-[#1E5C96] focus:bg-white focus:shadow-[0_0_0_3px_rgba(30,92,150,0.08)] text-[14px] font-medium transition-all rounded-lg";

  return (
    <section id="contact" className="relative py-12 sm:py-16 md:py-24 overflow-hidden bg-white">
      <Container className="relative z-10">
        <div className="flex min-w-0 flex-col lg:flex-row items-start gap-10 sm:gap-16 lg:gap-20">

          {/* ——— Left Text ——— */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:w-1/2 lg:sticky lg:top-32"
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="text-[13px] font-bold text-[#1E5C96] uppercase tracking-[0.15em]">
                Get in Touch
              </span>
              <div className="w-12 h-[1px] bg-[#94A3B8]" />
            </div>

            <h2
              className="font-bold text-[#0F172A] leading-[1.1] mb-6 text-[32px] sm:text-[36px] md:text-[40px] lg:text-[48px]"
            >
              Ready to Start <br className="hidden md:block" />
              <span className="text-[#1E5C96]">Your Project?</span>
            </h2>

            <p className="text-[#64748B] text-[15px] sm:text-[16px] font-medium leading-[1.7] max-w-md mb-10">
              Connect with our experts to discuss your project requirements,
              get a tailored quote, or explore our full range of premium
              industrial tools and services.
            </p>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 w-fit">
                <div className="w-12 h-12 bg-[#F1F5F9] border border-[rgba(0,0,0,0.05)] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone size={18} className="text-[#1E5C96]" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-[0.15em] mb-1">Call Us</p>
                  <a href="tel:+918799600155" className="block text-[15px] font-bold text-[#0F172A] hover:text-[#1E5C96] transition-colors">+91 8799600155</a>
                  <a href="tel:+919510105435" className="block text-[15px] font-bold text-[#0F172A] hover:text-[#1E5C96] transition-colors">+91 9510105435</a>
                </div>
              </div>
              <a href="mailto:theryan0007@gmail.com" className="flex items-center gap-4 group w-fit">
                <div className="w-12 h-12 bg-[#F1F5F9] border border-[rgba(0,0,0,0.05)] rounded-full group-hover:bg-[#1E5C96] flex items-center justify-center flex-shrink-0 transition-all duration-300">
                  <Mail size={18} className="text-[#1E5C96] group-hover:text-white transition-colors" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#94A3B8] uppercase tracking-[0.15em] mb-1">Email Us</p>
                  <p className="text-[15px] font-bold text-[#0F172A] group-hover:text-[#1E5C96] transition-colors break-all">theryan0007@gmail.com</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* ——— Right Enquiry Form ——— */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="w-full min-w-0 lg:w-1/2"
          >
            <div
              className="relative min-w-0 rounded-2xl border border-[rgba(0,0,0,0.05)] bg-white p-5 sm:p-8 md:p-12 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
            >
              <div className="absolute top-0 left-0 right-0 h-[4px] bg-[#1E5C96] rounded-t-2xl" />

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 bg-[#ECFDF5] rounded-full flex items-center justify-center mb-5">
                    <CheckCircle size={32} className="text-[#10B981]" strokeWidth={2} />
                  </div>
                  <h3 className="font-bold text-[#0F172A] text-[22px] mb-2">Enquiry Sent!</h3>
                  <p className="text-[#64748B] text-[14px] font-medium">We have received your message and will get back to you shortly.</p>
                </motion.div>
              ) : (
                <>
                  <h3
                    className="font-bold text-[#0F172A] mb-2 text-[24px] sm:text-[28px] md:text-[32px]"
                  >
                    Send Enquiry
                  </h3>
                  <p className="text-[#94A3B8] text-[13px] font-medium mb-8">Fill out the form below and we'll get back to you shortly</p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Name & Phone Row */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1 relative">
                        <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none" strokeWidth={2} />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          required
                          pattern="[A-Za-z]+(?: [A-Za-z]+)*"
                          title="Please enter a name using letters and single spaces only."
                          className={`${inputBaseClass} !pl-11`}
                        />
                      </div>
                      <div className="flex-1 relative">
                        <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none" strokeWidth={2} />
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          onPaste={handlePhonePaste}
                          placeholder="Phone Number"
                          required
                          inputMode="numeric"
                          minLength={10}
                          maxLength={15}
                          pattern="[0-9]{10,15}"
                          title="Please enter 10 to 15 digits only."
                          className={`${inputBaseClass} !pl-11`}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="relative">
                      <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8] pointer-events-none" strokeWidth={2} />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        required
                        pattern="[A-Za-z0-9._%+-]+@gmail\.com"
                        title="Please enter a valid Gmail address ending in @gmail.com."
                        className={`${inputBaseClass} !pl-11`}
                      />
                    </div>

                    {/* Message */}
                    <div className="relative">
                      <MessageSquare size={16} className="absolute left-4 top-4 text-[#94A3B8] pointer-events-none" strokeWidth={2} />
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your requirements..."
                        rows={4}
                        required
                        pattern="[\s\S]*\S[\s\S]*"
                        title="Please enter your requirements."
                        className="w-full px-4 pl-11 py-3 bg-[#F8FAFC] text-[#0F172A] placeholder:text-[#94A3B8] border border-[rgba(0,0,0,0.08)] focus:outline-none focus:border-[#1E5C96] focus:bg-white focus:shadow-[0_0_0_3px_rgba(30,92,150,0.08)] text-[14px] font-medium transition-all rounded-lg resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-[52px] flex items-center justify-center gap-2 bg-[#04203B] hover:bg-[#1E5C96] text-white font-bold uppercase tracking-wider rounded-lg transition-all duration-300 shadow-sm hover:shadow-md disabled:opacity-70 disabled:cursor-not-allowed"
                      style={{ fontSize: '13px' }}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={15} strokeWidth={2.5} className="text-[#38BDF8] animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={15} strokeWidth={2.5} className="text-[#38BDF8]" />
                          Send Enquiry
                        </>
                      )}
                    </button>

                    {/* Divider */}
                    <div className="flex items-center gap-4 py-2">
                      <div className="flex-1 h-px bg-[rgba(0,0,0,0.05)]" />
                      <span className="text-[#94A3B8] text-[11px] font-bold uppercase tracking-[0.15em]">or reach us via</span>
                      <div className="flex-1 h-px bg-[rgba(0,0,0,0.05)]" />
                    </div>

                    {/* WhatsApp & Call Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={handleWhatsApp}
                        className="w-full min-w-0 shrink-0 sm:flex-1 h-[48px] bg-[#25D366] text-white font-bold text-[12px] flex items-center justify-center gap-2 whitespace-nowrap uppercase tracking-[0.05em] rounded-lg shadow-sm"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                        WhatsApp
                      </button>
                      <a
                        href="tel:+918799600155"
                        className="w-full min-w-0 shrink-0 sm:flex-1 h-[48px] bg-white border border-[rgba(0,0,0,0.1)] text-[#0F172A] font-bold text-[12px] flex items-center justify-center gap-2 whitespace-nowrap hover:border-[#1E5C96] hover:bg-[#F8FAFC] transition-all uppercase tracking-[0.05em] rounded-lg shadow-sm"
                      >
                        <Phone size={15} strokeWidth={2.5} className="text-[#1E5C96]" /> Call Now
                      </a>
                    </div>
                  </form>
                </>
              )}

              {/* Website Link */}
              <a
                href="http://www.theryaninternational.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block break-all text-center text-[#1E5C96] text-[13px] font-semibold hover:text-[#04203B] transition-colors mt-6"
              >
                www.theryaninternational.com
              </a>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};

export default CTA;
