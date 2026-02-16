import { About } from "@/components/sections/About"
import { Contact } from "@/components/sections/Contact"
import { Hero } from "@/components/sections/Hero"
import ProjectsReel from "@/components/sections/ProjectsReel"

export default function Home() {
  return (
    <main className="relative bg-bg-darker">
      <Hero />
      <ProjectsReel />
      <About />
      <Contact />
    </main>
  )
}
