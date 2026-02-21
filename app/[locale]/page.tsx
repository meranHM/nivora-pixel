import { SceneController } from "@/components/providers/MotionProvider"
import { HeroScene } from "@/components/sections/Hero"
import { ProjectsScene } from "@/components/sections/ProjectsReel"
import { AboutScene } from "@/components/sections/About"
import { ContactScene } from "@/components/sections/Contact"

export default function Home() {
  return (
    <main className="relative bg-bg-darker">
      <SceneController>
        <HeroScene />
        <ProjectsScene />
        <AboutScene />
        <ContactScene />
      </SceneController>
    </main>
  )
}
