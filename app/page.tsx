import Hero from '@/components/Hero'
import About from '@/components/About'
import TechStack from '@/components/TechStack'
import Work from '@/components/work'
import Resume from '@/components/resume'
import SkillsGrid from '@/components/SkillsGrid'
import Contact from '@/components/contact'
import React from 'react'

const page = () => {
  return (
    <div className="flex flex-col bg-transparent text-white min-h-screen">
      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="tech-stack">
        <TechStack />
      </section>

      <section id="work">
        <Work />
      </section>

      <section id="resume">
        <Resume />
      </section>

      <section id="skills">
        <SkillsGrid />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </div>
  )
}

export default page