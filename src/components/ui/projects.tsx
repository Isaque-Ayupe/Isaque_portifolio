"use client"

import * as React from "react"
import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Zap } from "lucide-react"


interface WordProps {
  children: string
  progress: any
  range: number[]
}

const Word: React.FC<WordProps> = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0, 1])

  return (
    <span className="relative mt-[12px] mr-1 text-3xl font-semibold">
      <span className="absolute opacity-20">{children}</span>
      <motion.span style={{ opacity: opacity }}>{children}</motion.span>
    </span>
  )
}

interface MagicTextProps {
  text: string
}

const MagicText: React.FC<MagicTextProps> = ({ text }) => {
  const container = useRef(null)

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "start 0.25"],
  })

  const words = text.split(" ")

  return (
    <p ref={container} className="flex flex-wrap leading-[0.5] p-4">
      {words.map((word, i) => {
        const start = i / words.length
        const end = start + 1 / words.length

        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        )
      })}
    </p>
  )
}

const LaserBeam: React.FC = () => {
  return (
    <div className="absolute top-0 left-0 w-full h-1 overflow-hidden">
      <motion.div
        className="absolute h-full w-32 bg-gradient-to-r from-transparent via-white to-transparent"
        animate={{
          x: ["-100%", "200%"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          boxShadow: "0 0 20px 4px rgba(255, 255, 255, 0.8)",
        }}
      />
    </div>
  )
}


interface ProjectSectionProps {
  name: string
  category: string
  description: string
  photoUrl: string
  reverse?: boolean
  Linkgithub?: string
}

const ProjectSection: React.FC<ProjectSectionProps> = ({
  name,
  category,
  description,
  photoUrl,
  reverse = false,
  Linkgithub = "#",
}) => {
  const sectionRef = useRef<HTMLElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const photoY = useTransform(scrollYProgress, [0, 1], [100, -100])
  const photoScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-black text-white overflow-hidden py-24"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className={`grid md:grid-cols-2 gap-16 items-center ${reverse ? 'md:flex-row-reverse' : ''}`}>
          
          {/* Photo Section */}
          <motion.div
            ref={photoRef}
            className={`relative ${reverse ? 'md:order-2' : ''}`}
            style={{ y: photoY, scale: photoScale }}
          >
            <div className="relative w-full max-w-md mx-auto">
              <LaserBeam />

              <motion.div
                className="relative overflow-hidden rounded-2xl border-2 border-white/30"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, ease: "easeOut" }}
                style={{
                  boxShadow: "0 0 60px rgba(255, 255, 255, 0.1)",
                }}
              >
                <img
                  src={photoUrl}
                  alt={name}
                  className="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <motion.div
                  className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-white"
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5, duration: 0.5 }}
                />
                <motion.div
                  className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-white"
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5, duration: 0.5 }}
                />
              </motion.div>

              <motion.div
                className="absolute -bottom-6 -right-6 bg-white text-black p-4 rounded-full shadow-2xl"
                initial={{ scale: 0, rotate: -180 }}
                animate={isVisible ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.6, type: "spring" }}
                style={{
                  boxShadow: "0 0 40px rgba(255, 255, 255, 0.3)",
                }}
              >
                <Zap className="w-8 h-8" />
              </motion.div>
            </div>
          </motion.div>

          {/* Text Section with Magic Text */}
          <div className={`space-y-8 ${reverse ? 'md:order-1' : ''}`}>
            <motion.div
              initial={{ opacity: 0, x: reverse ? -50 : 50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="inline-block mb-4">
                <span className="text-white font-mono text-sm tracking-wider uppercase border border-white/30 px-4 py-2 rounded-full bg-white/10">
                  {category}
                </span>
              </div>

              <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
                {name}
              </h2>

              <motion.div
                className="h-1 bg-gradient-to-r from-white to-transparent mb-8"
                initial={{ width: 0 }}
                animate={isVisible ? { width: "100%" } : {}}
                transition={{ duration: 1, delay: 0.5 }}
              />

              <MagicText text={description} />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1, duration: 0.6 }}
                className="mt-12"
              >
                <motion.a
                  href={Linkgithub}
                  target={Linkgithub !== "#" ? "_blank" : undefined}
                  rel={Linkgithub !== "#" ? "noreferrer" : undefined}
                  className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden border-2 border-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    boxShadow: "0 0 30px rgba(255, 255, 255, 0.2)",
                  }}
                >
                  <span className="relative z-10">Ver Projeto</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-400"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <div className="bg-black min-h-screen py-20">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Projetos Reais</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Uma seleção dos meus trabalhos mais recentes e impactantes.</p>
      </div>
      <ProjectSection
        name="Condomananger"
        category="Full Stack"
        description="Um sistema de gerenciamento de condominio completo, A fim de trazer Tecnlogia para sua moradia"
        photoUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=800&fit=crop"
        Linkgithub = "https://github.com/Isaque-Ayupe/Condomanger"
      />
      <ProjectSection
        name="Jarvis"
        category="AI & Tools"
        description="Agente de IA para auxilio em codigo, utilizando comandos de voz."
        photoUrl="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=800&fit=crop"
        reverse
      />
      <ProjectSection
        name="Portifolio Arquiteta"
        category="Web Design"
        description="Um portifolio para mostrar projetos e meio de contatos para uma arquiteta."
        photoUrl="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=800&fit=crop"
      />
    </div>
  )
}
