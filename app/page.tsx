import Hero from '@/components/Hero'
import About from '@/components/About'
import Work from '@/components/work'
import Resume from '@/components/resume'
import Contact from '@/components/contact'
import React from 'react'

const page = () => {
  return (
    <div className="flex flex-col">
      <section id="home">
        <Hero />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="work" className="bg-secondary/20">
        <Work />
      </section>

      <section id="resume">
        <Resume />
      </section>

      <section id="contact" className="bg-secondary/20">
        <Contact />
      </section>
    </div>
  )
}

export default page