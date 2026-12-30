"use client";

import { useId } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/components/ui/cn";
import type { FolderArtwork } from "@/data/projects";
import { FolderDetails } from "./folder-details";

const BACK = "M18 34Q18 20 32 20H82Q90 20 96 26Q101 31 110 31H188Q202 31 202 45V146Q202 160 188 160H32Q18 160 18 146Z";
const FLAP = "M12 82Q12 68 26 68H82C96 68 96 56 112 56H194Q208 56 208 70V147Q208 163 192 163H28Q12 163 12 147Z";

const spring = { duration: 0.45, ease: [0.3, 1.7, 0.5, 1] as const };
const contents: Variants = { rest: { y: 0, transition: spring }, hover: { y: -8, transition: spring } };
const flap: Variants = { rest: { scaleY: 1, transition: spring }, hover: { scaleY: 0.94, transition: spring } };

function Items({ items }: { items: FolderArtwork["items"] }) {
  const still = useReducedMotion();
  return items.map((item, i) => (
    <g key={item.transform} transform={item.transform}>
      <motion.g animate={still ? undefined : { y: [0, -3, 0] }} transition={{ duration: 3, delay: -i, repeat: Infinity, ease: "easeInOut" }}>
        {item.kind === "paper" ? (
          <>
            <path d="M0 7Q0 0 7 0H52L72 20V77Q72 84 65 84H7Q0 84 0 77Z" fill="#fff" />
            <path d="M52 0V14Q52 20 58 20H72Z" fill="#dfe1e8" />
            <path d="M11 20H40M11 30H54M11 40H48" stroke="#cfd2dc" strokeWidth="4" strokeLinecap="round" />
          </>
        ) : (
          <>
            <rect width={item.size} height={item.size} rx="11" fill={item.fill ?? "#fff"} stroke="#fff" strokeWidth="3.5" />
            {item.logo && item.logoBox && (
              <image href={item.logo.src} x={item.logoBox.offset} y={item.logoBox.offset} width={item.logoBox.size} height={item.logoBox.size} />
            )}
            {item.text && (
              <text x="31" y="41" textAnchor="middle" fontSize="31" fontWeight="700" fill="#1d3f75">{item.text}</text>
            )}
          </>
        )}
      </motion.g>
    </g>
  ));
}

type Props = { art: FolderArtwork; delay?: number; duration?: number; className?: string };

export function FolderArt({ art, delay = 0, duration = 4.2, className }: Props) {
  const id = useId().replace(/:/g, "");
  const still = useReducedMotion();
  const { image, ...cat } = art.cat;

  return (
    <svg viewBox="0 0 220 176" aria-hidden="true" className={cn("block h-auto w-full overflow-visible drop-shadow-lg", className)}>
      <defs>
        {([["back", art.back], ["front", art.front]] as const).map(([name, [from, to]]) => (
          <linearGradient key={name} id={`${id}-${name}`} x1="0" y1="0" x2="0" y2="1">
            <stop stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
        ))}
        <clipPath id={`${id}-clip`}><path d={FLAP} /></clipPath>
        <filter id={`${id}-blur`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
      </defs>

      <path d={BACK} fill={`url(#${id}-back)`} />
      <motion.g variants={contents}><Items items={art.items} /></motion.g>
      <motion.g
        animate={still ? undefined : { y: [40, 40, -4, -4, -4, -4, -4, 40, 40], rotate: [0, 0, 0, -8, 7, -3, 0, 0, 0] }}
        transition={{ duration, delay, times: [0, 0.12, 0.28, 0.38, 0.48, 0.58, 0.68, 0.82, 1], repeat: Infinity, ease: "easeInOut" }}
      >
        <image href={image.src} {...cat} preserveAspectRatio="xMidYMin meet" />
      </motion.g>

      <motion.g variants={flap} style={{ originY: 1 }}>
        <path d={FLAP} fill={`url(#${id}-front)`} fillOpacity={art.frontOpacity ?? 1} />
        {art.seeThrough && (
          <g clipPath={`url(#${id}-clip)`} opacity=".3">
            <g filter={`url(#${id}-blur)`}>
              <motion.g variants={contents}><Items items={art.items} /></motion.g>
            </g>
          </g>
        )}
        <path d={FLAP} fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="1.5" />
        <path d="M28 147H192M28 154H192" stroke="#000" strokeOpacity=".07" strokeWidth="1.2" />
        <FolderDetails type={art.front_details} />
      </motion.g>
    </svg>
  );
}
