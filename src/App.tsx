import React from 'react';
import { ContainerScroll } from './components/ui/container-scroll-animation';
import { About } from './components/ui/about';
import { Projects } from './components/ui/projects';
import { RadialOrbitalTimeline } from './components/ui/radial-orbital-timeline';
import { Timeline } from './components/ui/timeline';
import { Contact } from './components/ui/contact';
import { Code, Server, Database, Layout, Terminal } from 'lucide-react';
import virtuaImg from './public/images/Virtua.png';
export default function App() {
  // configuração de experiência
  const timelineData = [
    {
      title: "2025 - presente",
      content: (
        <div>
          <p className="text-gray-300 text-sm md:text-base font-normal mb-8">
            Analista de implantação, auxiliando em análise de requisitos de correção/modificação, além de realizar scripts para manutenção de banco de dados Fire bird, na empresa VITUA SOFTWARE.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop"
              SRC="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=300&fit=crop"
              alt="Code"
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full"
            />
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=300&fit=crop"
              alt="Setup"
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full"
            />
            <img
              src={virtuaImg}
              alt="Virtua Software"
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full"
            />
          </div>
        </div>
      ),
    },

    {
      title: "2024",
      content: (
        <div>
          <p className="text-gray-300 text-sm md:text-base font-normal mb-8">
            Início dos meus estudos em Engenharia de Software, focado em desenvolvimento full stack.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&h=300&fit=crop"
              alt="Team"
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full"
            />
            <img
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=300&fit=crop"
              alt="Office"
              className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full"
            />
          </div>
        </div>
      ),
    },
  ];

  // configuração de skills 
  const skillsData = [
    {
      id: 1,
      title: "Frontend",
      date: "React, vite.js",
      content: "Desenvolvimento de interfaces modernas, responsivas e de alta performance.",
      category: "Frontend",
      icon: Layout,
      relatedIds: [2, 3],
      status: "completed" as const,
      energy: 80,
    },
    {
      id: 2,
      title: "Backend",
      date: "Node.js, Python",
      content: "Criação de APIs RESTful escaláveis e seguras.",
      category: "Backend",
      icon: Server,
      relatedIds: [1, 4],
      status: "completed" as const,
      energy: 90,
    },
    {
      id: 3,
      title: "Database",
      date: "PostgreSQL, MongoDB",
      content: "Modelagem de dados e otimização de consultas.",
      category: "Database",
      icon: Database,
      relatedIds: [2],
      status: "completed" as const,
      energy: 85,
    },
    {
      id: 4,
      title: "DevOps",
      date: "Docker",
      content: "CI/CD, containerização e infraestrutura em nuvem.",
      category: "DevOps",
      icon: Terminal,
      relatedIds: [2],
      status: "in-progress" as const,
      energy: 30,
    },
    {
      id: 5,
      title: "Architecture",
      date: "Microservices",
      content: "Desenho de soluções de software escaláveis e resilientes.",
      category: "Architecture",
      icon: Code,
      relatedIds: [1, 2, 3, 4],
      status: "in-progress" as const,
      energy: 80,
    },
  ];

  return (
    <div className="bg-black min-h-screen text-white font-sans selection:bg-white selection:text-black">
      {/* Hero Section */}
      <section id="home" className="flex flex-col overflow-hidden">
        <ContainerScroll
          titleComponent={
            <>
              <h1 className="text-4xl font-semibold text-white">
                Olá, eu sou <br />
                <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none bg-gradient-to-r from-white via-gray-400 to-gray-600 bg-clip-text text-transparent">
                  Isaque Ayupe
                </span>
              </h1>
              <p className="mt-4 text-xl text-gray-400">Engenheiro de Software</p>
            </>
          }
        >
          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1400&h=720&fit=crop"
            alt="Workspace"
            className="mx-auto rounded-2xl object-cover h-full object-center grayscale hover:grayscale-0 transition-all duration-700"
            draggable={false}
          />
        </ContainerScroll>
      </section>

      {/* Sobre Section */}
      <section id="sobre">
        <About />
      </section>

      {/* Projetos Section */}
      <section id="projetos">
        <Projects />
      </section>

      {/* Habilidades Section */}
      <section id="habilidades" className="py-20 bg-black">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">Habilidades</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Meu ecossistema técnico e áreas de expertise.</p>
        </div>
        <RadialOrbitalTimeline timelineData={skillsData} />
      </section>

      {/* Experiência Section */}
      <section id="experiencia">
        <Timeline data={timelineData} />
      </section>

      {/* Contato Section */}
      <Contact />
    </div>
  );
}
