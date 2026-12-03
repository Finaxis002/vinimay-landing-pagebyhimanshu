"use client";

import { motion, type Variants } from "motion/react"; // npm i motion
import React from "react";

const word: Variants = {
  hidden: { opacity: 0, y: 10, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

type Props = {
  text: string;
  delay?: number;
  stagger?: number;
};

export default function BlurText({ text, delay = 0, stagger = 0.06 }: Props) {
  return (
    <motion.span
      className="block"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      variants={{
        hidden: {},
        show: {
          transition: { delayChildren: delay, staggerChildren: stagger },
        },
      }}
    >
      {text.split(" ").map((w, i) => (
        <React.Fragment key={i}>
          <motion.span variants={word} className="inline-block">
            {w}
          </motion.span>{" "}
        </React.Fragment>
      ))}
    </motion.span>
  );
}
