import Image from "next/image";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function CapSmithWebsite() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  const fadeInVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const cardHover = "hover:scale-105 transition-transform duration-300 shadow-lg";
  const buttonHover = "transition-transform transform hover:scale-105 hover:shadow-md";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-neutral-100 text-neutral-900 px-4 py-10 space-y-20">
      <motion.section
        className="text-center space-y-4"
        variants={fadeInVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex justify-center">
          <Image src="/capsmithco logo.png" alt="CapSmith Co. Logo" width={200} height={200} />
        </div>
        <motion.h1 className="text-4xl font-bold" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }}>
          CapSmith Co.
        </motion.h1>
        <motion.p className="text-lg text-neutral-600" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.4 } }}>
          Forged for Function. Designed for Expression.
        </motion.p>
        <Button className={`bg-black text-white font-bold ${buttonHover} animate-pulse`}>Shop Coming Soon</Button>
      </motion.section>

      <section ref={ref} className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {["3-in-1 Keycap Sets", "Custom Forge Program", "Companion Merch"].map((title, index) => (
          <motion.div
            key={title}
            variants={fadeInVariants}
            initial="hidden"
            animate={controls}
            transition={{ delay: 0.2 * index }}
          >
            <Card className={`bg-white shadow-md ${cardHover}`}>
              <CardContent className="p-6 space-y-3">
                <h2 className="text-xl font-semibold">{title}</h2>
                <p>
                  {title === "3-in-1 Keycap Sets"
                    ? "Modular designs with interchangeable layouts — one set, three visual styles."
                    : title === "Custom Forge Program"
                    ? "Submit your concept. We design your dream keycap set. Small-batch orders welcome."
                    : "Matching desk mats, wrist rests, packaging, and more to complete the look."}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </section>

      <motion.section
        className="max-w-4xl mx-auto text-center space-y-8"
        variants={fadeInVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="text-2xl font-bold">The Mission</h2>
        <p className="text-neutral-700">
          CapSmith Co. exists to turn mechanical keyboards into works of art. Whether you're a gamer, designer, collector, or just someone who types a lot — our keycaps are crafted to tell stories through form and function.
        </p>
        <Button className={`bg-black text-white font-bold ${buttonHover}`}>Request a Custom Order</Button>
      </motion.section>

      <motion.section
        className="max-w-3xl mx-auto text-center space-y-6"
        variants={fadeInVariants}
        initial="hidden"
        animate="visible"
      >
        <h2 className="text-2xl font-bold">Contact Us</h2>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full p-2 border border-gray-300 rounded"
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full p-2 border border-gray-300 rounded"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              required
              rows="4"
              className="w-full p-2 border border-gray-300 rounded"
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
            <Button type="submit" className={`bg-black text-white font-bold ${buttonHover}`}>Send Message</Button>
          </form>
        ) : (
          <p className="text-green-600 font-semibold">Thank you! We'll be in touch soon.</p>
        )}
      </motion.section>

      <footer className="text-center pt-10 border-t border-neutral-300 text-sm text-neutral-500">
        <p>&copy; {new Date().getFullYear()} CapSmith Co. All rights reserved.</p>
      </footer>
    </main>
  );
}