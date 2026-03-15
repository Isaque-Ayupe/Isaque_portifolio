"use client";

import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { User, Code, Zap } from "lucide-react";

interface LaserBeamProps {
  delay?: number;
}

const LaserBeam: React.FC<LaserBeamProps> = ({ delay = 0 }) => {
  return (
    <motion.div
      className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/60 to-transparent"
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{
        scaleX: [0, 1, 1, 0],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 2,
        delay,
        repeat: Infinity,
        repeatDelay: 3,
        ease: "easeInOut",
      }}
      style={{
        transformOrigin: "left",
      }}
    />
  );
};

export function About() {
  const profileImage = new URL("../../public/images/profile.png", import.meta.url)
    .href;
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });
  const isTextInView = useInView(textRef, { once: false, amount: 0.4 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0, 1, 1, 0]
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const skills = [
    "React",
    "TypeScript",
    "Node.js",
    "Performance",
    "SQL",
    "AI AGENTS",
    "Python",
    "FastAPI",
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full bg-black text-white overflow-hidden py-24 px-4"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
      
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-black via-zinc-900/40 to-black"
        style={{ opacity: backgroundOpacity }}
      />

      <motion.div
        className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
        animate={{
          scaleX: [0, 1, 0],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 2,
        }}
      />

      <motion.div
        className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="container mx-auto max-w-6xl relative z-10"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 mb-6"
            whileHover={{ scale: 1.05 }}
          >
            <Zap className="w-4 h-4 text-white" />
            <span className="text-white/80 text-sm font-medium">SOBRE MIM</span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-semibold max-w-3xl mx-auto bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
            Isaque Ayupe
          </h2>
          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-transparent via-white/70 to-transparent mx-auto mt-6"
            initial={{ width: 0 }}
            animate={{ width: 128 }}
            transition={{ duration: 1, delay: 0.4 }}
          />
          <p className="text-sm md:text-base text-gray-400 mt-6 max-w-2xl mx-auto">
            Sou um engenheiro de software focado em criar soluções para todos os tipos de problemas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div className="relative order-2 lg:order-1" variants={itemVariants}>
            <motion.div
              className="relative w-full max-w-md mx-auto aspect-square rounded-2xl overflow-hidden border border-white/20"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <LaserBeam delay={0} />
              <LaserBeam delay={0.5} />
              <LaserBeam delay={1} />

              {/* Configuração da imagem */}
              <img
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                src={profileImage}
                alt="Isaque Ayupe"
              />

              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              <motion.div
                className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full"
                whileHover={{ translateY: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center gap-3 text-white">
                  <User className="w-5 h-5 text-white/80" />
                  <span className="font-medium">Engenheiro de Software</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -right-6 w-28 h-28 border border-white/10 rounded-2xl -z-10"
              animate={{
                rotate: [0, 90, 180, 270, 360],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </motion.div>

          <motion.div
            ref={textRef}
            className="space-y-8 order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            animate={isTextInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div className="space-y-4" variants={itemVariants}>
              <h3 className="text-2xl md:text-3xl font-semibold text-white flex items-center gap-3">
                <Code className="w-7 h-7 text-white/80" />
                Minha Abordagem
              </h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Desenvolvo com foco em performance, arquitetura limpa e busco principalmente soluções escaláveis.
              </p>
            </motion.div>

            <motion.div className="space-y-4" variants={itemVariants}>
              <h4 className="text-lg font-semibold text-white">Core Skills</h4>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    className="px-4 py-2 rounded-lg bg-white/5 border border-white/15 text-gray-200 font-medium"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isTextInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.08 }}
                    whileHover={{
                      scale: 1.06,
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                      borderColor: "rgba(255, 255, 255, 0.3)",
                    }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div className="grid grid-cols-1 sm:grid-cols-3 gap-6" variants={itemVariants}>
              {[
                { number: "1 ", label: "Ano de experiência" },
                { number: "2", label: "Projetos entregues" },
                { number: "100%", label: "Foco em qualidade" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-5 rounded-xl bg-white/5 border border-white/10"
                >
                  <div className="text-3xl md:text-4xl font-semibold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
