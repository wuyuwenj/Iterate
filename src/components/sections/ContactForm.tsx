"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TerminalCard } from "@/components/ui/TerminalCard";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <p className="text-text-primary text-sm mb-8">
          {">"} connect --with james
        </p>

        <TerminalCard className="space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="space-y-2 text-sm">
              <p>
                <span className="text-text-primary">email: </span>
                <a
                  href="mailto:wuyuwen0@gmail.com"
                  className="text-accent hover:text-accent-hover transition-colors"
                >
                  wuyuwen0@gmail.com
                </a>
              </p>
              <p>
                <span className="text-text-primary">github: </span>
                <a
                  href="https://github.com/wuyuwenj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent-hover transition-colors"
                >
                  github.com/wuyuwenj
                </a>
              </p>
              <p>
                <span className="text-text-primary">linkedin: </span>
                <a
                  href="https://linkedin.com/in/wuyuwenj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent-hover transition-colors"
                >
                  linkedin.com/in/wuyuwenj
                </a>
              </p>
              <p>
                <span className="text-text-primary">location: </span>
                <span className="text-text-body">SF Bay Area</span>
              </p>
            </div>

            <div className="border-t border-border mt-6 pt-6">
              {!sent ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-3"
                >
                  <p className="text-text-primary text-sm">{">"} send_message</p>
                  <input
                    type="text"
                    placeholder="your name"
                    required
                    className="w-full bg-bg-primary border border-border rounded px-3 py-2 text-sm text-text-body placeholder:text-text-muted outline-none focus:border-text-primary transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="your email"
                    required
                    className="w-full bg-bg-primary border border-border rounded px-3 py-2 text-sm text-text-body placeholder:text-text-muted outline-none focus:border-text-primary transition-colors"
                  />
                  <textarea
                    placeholder="your message"
                    required
                    rows={4}
                    className="w-full bg-bg-primary border border-border rounded px-3 py-2 text-sm text-text-body placeholder:text-text-muted outline-none focus:border-text-primary transition-colors resize-none"
                  />
                  <button
                    type="submit"
                    className="border border-accent text-accent px-4 py-2 rounded text-sm hover:bg-accent hover:text-bg-primary transition-colors"
                  >
                    [send]
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-text-primary text-sm"
                >
                  <p>{">"} message sent successfully!</p>
                  <p className="text-text-muted text-xs mt-1">
                    Just kidding, this form is decorative for now. Email me
                    directly!
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </TerminalCard>
      </div>
    </section>
  );
}
