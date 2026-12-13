
import {
  profile,
  experiences,
  projects
} from "@/data/portfolio";

export default function Home() {
  return (
    <main>
      <section>
        <h1>{"Hello, I'm "}{profile.name}</h1>
        <h2>{profile.role}</h2>
        <p>{profile.bio}</p>

        <p>
          {profile.availableForWork
            ? "Available for work"
            : "Not available"}
        </p>
      </section>

      <section>
        <h2>Experience</h2>

        {experiences.map((experience) => (
          <div key={experience.id}>
            <h3>{experience.role}</h3>
            <p>{experience.company}</p>
          </div>
        ))}
      </section>

      <section>
        <h2>Projects</h2>

        {projects.map((project) => (
          <div key={project.id}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
