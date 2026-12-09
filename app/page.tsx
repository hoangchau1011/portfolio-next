import ProfilePhoto from "@/components/profile-photo";
import Link from "next/link";
import {
  Monitor,
  Cpu,
  Wifi,
  Brain,
  ArrowRight,
} from "lucide-react";
import MagneticButton from "@/components/motion/magnetic-button";
import { projects } from "@/lib/projects";
import InteractiveCard from "@/components/motion/interactive-card";
import HomeOverview from "@/components/home-overview";
const skillGroups = [
  {
    title: "Web Development",
    icon: Monitor,
    skills: ["React", "Next.js", "TypeScript"],
    color: "bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400",
  },
  {
    title: "Automation",
    icon: Cpu,
    skills: ["PLC Omron", "Ladder Logic", "Grafcet"],
    color: "bg-orange-100 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400",
  },
  {
    title: "IoT",
    icon: Wifi,
    skills: ["ESP32", "C++", "Sensors"],
    color: "bg-green-100 text-green-600 dark:bg-green-950/50 dark:text-green-400",
  },
  {
    title: "AI & Xử lý ảnh",
    icon: Brain,
    skills: ["Python", "PyTorch", "U-Net"],
    color: "bg-purple-100 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400",
  },
];

const projectStyles = {
  blue: skillGroups[0],
  orange: skillGroups[1],
  green: skillGroups[2],
  purple: skillGroups[3],
};

export default function Home() {
  const featuredProjects = projects
    .filter((project) => project.slug !== "portfolio")
    .slice(0, 3);

  return (
    <main className="portfolio-container space-y-10 py-8 home-redesign">

      {/* Giới thiệu */}
      <section
        id="home"
        className="portfolio-hero rounded-2xl border border-[var(--portfolio-border)] p-6 sm:p-8"
      >
        <div className="candy-hero-layout">
          <div className="candy-hero-content">
            <p className="font-medium text-[color:var(--portfolio-accent)]">
              Xin chào, mình là
            </p>

            <h1 className="portfolio-name mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Nguyễn Hoàng Châu
            </h1>

            <p className="mt-4 text-lg font-medium">
              Physics Student · HCMUS
            </p>

            <p className="portfolio-description mt-2">
              Automation · IoT · AI · Web Development
            </p>

            <div className="candy-hero-actions mt-6 flex flex-wrap gap-5">
              <MagneticButton strength={0.5}>
                <Link
                  href="/projects"
                  className="portfolio-button"
                >
                  Xem dự án
                  <ArrowRight size={18} />
                </Link>
              </MagneticButton>

              <MagneticButton strength={0.5}>
                <Link
                  href="/about"
                  className="portfolio-button-outline"
                >
                  Về mình
                </Link>
              </MagneticButton>
            </div>
          </div>

          <ProfilePhoto />
        </div>
      </section>

      {/* Kỹ năng */}
      <section>
        <h2 className="portfolio-title mb-5 text-2xl font-bold">
          Kỹ năng chuyên môn
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <article
                key={group.title}
                data-tone={["blue", "orange", "green", "purple"][index]}
                className="portfolio-card"
              >
                <div className={`w-fit rounded-xl p-3 ${group.color}`}>
                  <Icon size={26} />
                </div>

                <h3 className="mt-4 font-semibold">
                  {group.title}
                </h3>

                <div className="mt-3 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="portfolio-tag"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Dự án nổi bật */}
      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

          <h2 className="portfolio-title text-2xl font-bold">
            Dự án nổi bật
          </h2>

          <Link
            href="/projects"
            className="text-sm font-medium text-[color:var(--portfolio-accent)] hover:underline"
          >
            Xem tất cả →
          </Link>

        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {featuredProjects.map((project) => {
            const style =
              projectStyles[
              project.color as keyof typeof projectStyles
              ] ?? projectStyles.blue;

            const Icon = style.icon;

            return (
              <InteractiveCard
                key={project.slug}
                tone={project.color}
                className="portfolio-card flex flex-col"
                tilt={6}
              >
                <div className={`portfolio-cover flex h-28 items-center justify-center rounded-xl ${style.color}`}>
                  <Icon size={42} />
                </div>

                <p className="mt-4 text-xs font-medium text-[color:var(--portfolio-accent)]">
                  {project.category}
                </p>

                <h3 className="mt-2 flex-1 text-lg font-semibold">
                  {project.title}
                </h3>

                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--portfolio-accent)] hover:underline"
                >
                  Xem chi tiết
                  <ArrowRight size={16} />
                </Link>
              </InteractiveCard>
            );
          })}
        </div>
      </section>
      <HomeOverview />
    </main>
  );
}
