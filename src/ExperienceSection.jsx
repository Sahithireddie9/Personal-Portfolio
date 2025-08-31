import { Briefcase, Building2, MapPin, CalendarDays, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const experiences = [
  {
    company: "USAA",
    location: "United States",
    role: "Software Engineer II",
    start: "Feb 2024",
    end: "Present",
    bullets: [
      "Migrated legacy systems to Dockerized Spring Boot microservices on AWS ECS, refactoring 10+ monolithic APIs into modular services and cutting deployment time by ~50%.",
      "Designed and deployed a Kafka-based ingestion pipeline processing 500K+ daily financial records, reducing manual handling by 60% and boosting throughput by 40%.",
      "Optimized complex SQL on a 1TB+ Oracle DB, reducing financial report generation from 3 hours to ~20 minutes.",
      "Built React + TypeScript features from Figma to production, improving user engagement by ~25% across digital banking and payment flows.",
      "Established automated tests with JUnit, TestNG, and Cucumber (85%+ coverage), reducing post-release bugs by ~35%.",
    ],
  },
  {
    company: "Aditya Birla Sun Life Insurance",
    location: "Mumbai, India",
    role: "Software Engineer",
    start: "May 2021",
    end: "Jun 2023",
    bullets: [
      "Streamlined CI/CD via GitHub Actions and Jenkins; added automated testing (JUnit, Jasmine) — reduced post-release defects by ~35%.",
      "Integrated ELK with Spring Boot apps, cutting debugging time by ~40%.",
      "Built Spring Boot + MySQL REST APIs supporting 100K+ monthly registrations.",
      "Automated compliance/trading reports with Python + Shell, shrinking generation time from 45 min to <5 min and improving audit responsiveness by ~60%.",
    ],
  },
];

export default function ExperienceSection({ className }) {
  return (
    <section id="experience" className={cn("py-24 px-4", className)}>
      <div className="container max-w-5xl">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Experience</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Highlights from my recent roles—modernization, microservices, data pipelines, and clean UX.
        </p>

        <div className="relative">
          {/* Timeline rail */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-[hsl(var(--border))]" />

          <ul className="space-y-10">
            {experiences.map((exp, idx) => (
              <li
                key={idx}
                className={cn(
                  "grid md:grid-cols-2 gap-8 items-stretch",
                  idx % 2 === 0 ? "md:[&>*:first-child]:order-2" : ""
                )}
              >
                {/* Spacer for alternating layout */}
                <div className="hidden md:block" aria-hidden />

                {/* Card */}
                <article className="gradient-border bg-card/80 backdrop-blur rounded-xl border p-6 h-full card-hover">
                  <header className="flex flex-wrap items-start gap-3 mb-4">
                    <span className="chip-primary inline-flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5" />
                      {exp.role}
                    </span>
                    <span className="chip-primary inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5" />
                      {exp.company}
                    </span>
                    {exp.location && (
                      <span className="chip-primary inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    )}
                    <span className="chip-primary inline-flex items-center gap-1">
                      <CalendarDays className="w-3.5 h-3.5" />
                      {exp.start} — {exp.end}
                    </span>
                  </header>

                  <ul className="space-y-2 text-left">
                    {exp.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2">
                        <ChevronRight className="w-4 h-4 shrink-0 mt-1 text-primary" />
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-12 flex justify-center">
          <a href="#contact" className="cosmic-button">
            Hire me
          </a>
        </div>
      </div>
    </section>
  );
}
