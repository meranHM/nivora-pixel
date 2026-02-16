"use client"

import { ProjectCard } from "./ProjectCard"
import { projectsData } from "@/lib/data/projects"

const ProjectsReel = () => {
  return (
    <section className="relative bg-bg-darker">
      {/* Section Header */}
      <div className="px-8 md:px-16 py-20 max-7-xl mx-auto">
        <div className="space-y-4">
          <span className="text-sm text-cyan-400 font-mono tracking-wider uppercase">
            Selected Work
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white">
            Featured Projects
          </h2>
        </div>
      </div>

      {/* Projects */}
      <div className="relative">
        {projectsData.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}

export default ProjectsReel
