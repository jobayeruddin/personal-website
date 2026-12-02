"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Tag } from "@/components/ui/Tag";

const skillCategories = [
  {
    title: "Design skills",
    items: [
      "User experience (UX)",
      "User interface (UI)",
      "User research",
      "Prototyping",
      "Wireframing",
      "Design systems",
      "Accessibility",
    ],
  },
  {
    title: "Soft skills",
    items: [
      "Cross-functional collaboration",
      "Stakeholder communication",
      "Problem-solving",
      "Creativity",
      "Attention to detail",
      "Empathy",
      "Critical thinking",
      "Time management",
    ],
  },
  {
    title: "Technical skills",
    items: [
      { name: "Figma", icon: "https://simpleicons.org/icons/figma.svg" },
      { name: "Sketch", icon: "https://simpleicons.org/icons/sketch.svg" },
      {
        name: "Adobe Creative Suite",
        icon: "https://simpleicons.org/icons/adobecreativecloud.svg",
      },
      { name: "Framer", icon: "https://simpleicons.org/icons/framer.svg" },
      { name: "Spline", icon: "https://simpleicons.org/icons/spline.svg" },
      { name: "Jitter", icon: "https://simpleicons.org/icons/jitter.svg" },
      { name: "HTML", icon: "https://simpleicons.org/icons/html5.svg" },
      { name: "CSS", icon: "https://simpleicons.org/icons/css3.svg" },
      {
        name: "JavaScript",
        icon: "https://simpleicons.org/icons/javascript.svg",
      },
      {
        name: "TypeScript",
        icon: "https://simpleicons.org/icons/typescript.svg",
      },
      { name: "React", icon: "https://simpleicons.org/icons/react.svg" },
      { name: "Node.js", icon: "https://simpleicons.org/icons/nodedotjs.svg" },
      { name: "Python", icon: "https://simpleicons.org/icons/python.svg" },
      { name: "ChatGPT", icon: "https://simpleicons.org/icons/openai.svg" },
      { name: "Swift", icon: "https://simpleicons.org/icons/swift.svg" },
    ],
  },
];

export function SkillsSection() {
  return (
    <section
      aria-labelledby="skills-heading"
      className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="rounded-[56px] bg-gradient-to-b from-[rgb(242,244,246)] to-white p-8 lg:p-[104px]">
          <header className="mb-12 lg:mb-16">
            <ScrollReveal delay={0}>
              <h2
                className="font-display font-semibold text-ink text-[clamp(28px,1.4rem+2vw,32px)]"
                id="skills-heading"
              >
                Skills
              </h2>
            </ScrollReveal>
          </header>

          <div className="grid gap-8 lg:gap-[104px] lg:grid-cols-3">
            {skillCategories.map((category, catIndex) => (
              <ScrollReveal key={category.title} delay={catIndex * 100}>
                <div className="flex flex-col gap-6">
                  <h3 className="font-display font-semibold text-ink text-[24px] leading-[1.3]">
                    {category.title}
                  </h3>
                  {category.items.map((item, _itemIndex) => {
                    if (typeof item === "string") {
                      return (
                        <Tag key={item} className="text-sm" variant="muted">
                          {item}
                        </Tag>
                      );
                    }

                    return (
                      <a
                        key={item.name}
                        className="flex items-center gap-3 px-4 py-3 bg-white border border-[rgb(228,233,237)] rounded-[16px] hover:border-rule hover:bg-rule transition-colors duration-220 group"
                        href={`https://${item.name.toLowerCase().replace(/\s+/g, "")}.com`}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <img
                          alt=""
                          aria-hidden="true"
                          className="w-6 h-6 group-hover:scale-110 transition-transform duration-220"
                          src={item.icon}
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                        <span className="font-medium text-ink group-hover:text-accent transition-colors duration-220">
                          {item.name}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
