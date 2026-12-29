"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Handshake, MapPin } from "lucide-react";
import { partnersData } from "@/data/partnersData";

export const PartnersBlock: React.FC = () => {
  return (
    <div id="parceiros" className="mt-16 sm:mt-20 scroll-mt-28">
      <motion.h3
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-2xl sm:text-3xl font-extrabold text-brand-slate dark:text-slate-200 tracking-tight text-center mb-8"
      >
        Os Nossos Parceiros
      </motion.h3>

      <div className="max-w-4xl mx-auto space-y-6">
        {partnersData.map((partner) => (
          <motion.article
            key={partner.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group flex flex-col sm:flex-row items-stretch gap-6 sm:gap-8 rounded-2xl bg-canvas-light-1 dark:bg-surface-dark-card/80 border border-slate-200/90 dark:border-white/10 p-6 sm:p-7 shadow-xs hover:shadow-md hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300"
          >
            {/* Fundo sempre branco: o roxo do logótipo perde contraste em modo escuro */}
            <div className="sm:w-56 flex-shrink-0 flex flex-col items-center justify-center gap-2 rounded-xl bg-white border border-slate-100 dark:border-white/5 p-5 shadow-2xs">
              <Image
                src={partner.logo}
                alt={`Logótipo ${partner.name}`}
                width={80}
                height={80}
                className="w-20 h-20 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span aria-hidden="true" className="text-lg font-bold tracking-tight text-slate-900">
                {partner.name}
              </span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-surface-dark-pill text-slate-700 dark:text-slate-300 border border-transparent dark:border-white/10">
                  <Handshake size={11} className="text-brand-blue dark:text-brand-steel" />
                  {partner.role}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100/70 dark:bg-surface-dark-pill text-slate-500 dark:text-slate-400">
                  <MapPin size={11} />
                  {partner.location}
                </span>
              </div>

              <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 leading-snug">
                {partner.name}
              </h4>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {partner.description}
              </p>

              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {partner.areas.join(" · ")}
              </p>

              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy dark:text-brand-steel hover:text-brand-primary-hover dark:hover:text-white transition-colors"
              >
                <span>Visitar website da {partner.name}</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};
