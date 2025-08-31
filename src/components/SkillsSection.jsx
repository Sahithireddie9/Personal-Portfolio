import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Backend
  { name: "Java", level: 95, category: "backend" },
  { name: "Spring Boot", level: 92, category: "backend" },
  { name: "Spring Security (OAuth2/JWT)", level: 90, category: "backend" },
  { name: "Spring Data JPA / Hibernate", level: 88, category: "backend" },
  { name: "Spring Batch", level: 85, category: "backend" },
  { name: "Microservices (REST APIs)", level: 92, category: "backend" },
  { name: "Kafka", level: 85, category: "backend" },
  { name: "Node.js", level: 75, category: "backend" },

  // Frontend
  { name: "React", level: 88, category: "frontend" },
  { name: "TypeScript", level: 85, category: "frontend" },
  { name: "JavaScript", level: 88, category: "frontend" },
  { name: "HTML5/CSS3", level: 90, category: "frontend" },
  { name: "Bootstrap", level: 80, category: "frontend" },
  { name: "Angular", level: 70, category: "frontend" },

  // Databases
  { name: "Oracle", level: 90, category: "databases" },
  { name: "MySQL", level: 85, category: "databases" },
  { name: "MongoDB", level: 75, category: "databases" },
  { name: "DynamoDB", level: 70, category: "databases" },
  { name: "Redis", level: 70, category: "databases" },
  { name: "Cassandra", level: 65, category: "databases" },
  { name: "Elasticsearch", level: 75, category: "databases" },

  // Cloud & DevOps
  { name: "AWS (ECS, S3, CloudWatch)", level: 85, category: "cloud" },
  { name: "Docker", level: 85, category: "cloud" },
  { name: "Kubernetes", level: 70, category: "cloud" },
  { name: "Jenkins / GitHub Actions", level: 80, category: "cloud" },
  { name: "Maven / Gradle", level: 85, category: "cloud" },
  { name: "ELK Stack", level: 75, category: "cloud" },

  // Testing & Quality
  { name: "JUnit / Mockito", level: 88, category: "testing" },
  { name: "Selenium / Postman", level: 80, category: "testing" },
  { name: "Cucumber / BDD", level: 78, category: "testing" },
  { name: "Jest / Playwright / Karma", level: 70, category: "testing" },

  // Data & Analytics
  { name: "Hadoop / Spark", level: 65, category: "data" },
  { name: "Power BI / Tableau", level: 70, category: "data" },

  // Core & Methods
  { name: "Data Structures & Algorithms", level: 90, category: "core" },
  { name: "System Design", level: 85, category: "core" },
  { name: "Agile / Scrum / SDLC", level: 88, category: "core" },
  { name: "Design Patterns & Principles", level: 85, category: "core" },
];

const categories = [
  "all",
  "backend",
  "frontend",
  "databases",
  "cloud",
  "testing",
  "data",
  "core",
];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, idx) => (
            <div key={idx} className="bg-card p-6 rounded-lg shadow-xs card-hover">
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>

              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
