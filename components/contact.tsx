"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { message } from "antd";
import { motion } from "framer-motion";
import { FaPaperPlane, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";
import "@ant-design/v5-patch-for-react-19";

const contactSchema = z.object({
  fullname: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "Tell me a bit more about your project"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setLoading(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.fullname,
          email: data.email,
          message: data.message,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        message.success("✅ Message Sent! I'll get back to you personally within 24 hours.");
        reset();
      } else {
        message.error(`❌ ${result.message || "Something went wrong. Please try again."}`);
      }
    } catch (error) {
      console.error("Submission error:", error);
      message.error("❌ Submission failed. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen py-16 sm:py-24 px-4 sm:px-8 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-20 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-primary/10 rounded-full blur-[80px] sm:blur-[120px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-20 right-10 w-64 sm:w-96 h-64 sm:h-96 bg-accent/10 rounded-full blur-[80px] sm:blur-[120px] -z-10 animate-pulse-slow delay-1000" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-primary font-mono text-xs sm:text-sm tracking-widest uppercase">Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-4 text-glow italic">Let&apos;s build something great.</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          {/* Contact Info (4 cols equivalent) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 space-y-6 sm:space-y-8"
          >
            <div className="glass-card p-6 sm:p-8 rounded-2xl sm:rounded-3xl border-white/5 space-y-6 sm:space-y-8">
              <ContactInfoItem
                icon={<FaEnvelope />}
                label="Direct Email"
                value="manas@techsunset.com"
                sub="I'll reply within 24 hours"
              />
              <ContactInfoItem
                icon={<FaPhone />}
                label="Phone / WhatsApp"
                value="+91 9217197294"
                sub="Mon - Fri, 10am - 6pm IST"
              />
              <ContactInfoItem
                icon={<FaMapMarkerAlt />}
                label="Location"
                value="Noida, India"
                sub="Open to remote work worldwide"
              />
            </div>

            <div className="text-center p-4">
              <p className="text-slate-500 text-xs sm:text-sm italic">&ldquo;Good software is built with passion and attention to detail.&rdquo;</p>
            </div>
          </motion.div>

          {/* Form (8 cols equivalent) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8"
          >
            <div className="glass-card p-6 sm:p-8 md:p-12 rounded-[24px] sm:rounded-[32px] md:rounded-[40px] border-white/10 relative">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Your Name</label>
                    <Input
                      placeholder="John Doe"
                      className="bg-secondary/20 border-white/10 text-white placeholder:text-slate-600 focus:ring-primary/40 h-12 sm:h-14 rounded-xl"
                      {...register("fullname")}
                    />
                    {errors.fullname && <p className="text-[10px] text-red-500 mt-2 ml-1">{errors.fullname.message}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Email Address</label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      className="bg-secondary/20 border-white/10 text-white placeholder:text-slate-600 focus:ring-primary/40 h-12 sm:h-14 rounded-xl"
                      {...register("email")}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 mt-2 ml-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Message</label>
                  <Textarea
                    placeholder="Briefly describe your project or inquiry..."
                    rows={5}
                    className="bg-secondary/20 border-white/10 text-white placeholder:text-slate-600 focus:ring-primary/40 rounded-xl sm:rounded-2xl resize-none p-4"
                    {...register("message")}
                  />
                  {errors.message && <p className="text-[10px] text-red-500 mt-2 ml-1">{errors.message.message}</p>}
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 sm:py-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-primary/30 transition-all transform active:scale-[0.98] flex items-center justify-center gap-3 text-base sm:text-lg"
                >
                  {loading ? "Sending..." : <><FaPaperPlane /> Send Message</>}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

function ContactInfoItem({ icon, label, value, sub }: { icon: React.ReactNode, label: string, value: string, sub: string }) {
  return (
    <div className="flex gap-5 items-start group">
      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-xl border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{label}</p>
        <p className="font-bold text-white text-lg">{value}</p>
        <p className="text-xs text-slate-500 mt-1">{sub}</p>
      </div>
    </div>
  )
}

export default Contact;
