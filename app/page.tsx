"use client";

import Image from "next/image";
import React from "react";

export default function Home() {
  const projects = [{}
    // {
    //   title: "Agent Access Mobile",
    //   type: "Flutter (Android + iOS)",
    //   img: "https://images.unsplash.com/photo-1587614382346-ac6f2a1f9a4b?w=1200&q=80",
    //   description:
    //     "Cross-platform file manager with background location, offline sync and Room/CoreData integration.",
    //   link: "#projects",
    // },
    // {
    //   title: "Scratch Rewards",
    //   type: "Flutter",
    //   img: "https://images.unsplash.com/photo-1526378726593-5f5e3f3a0b7f?w=1200&q=80",
    //   description:
    //     "Interactive scratch reward system with animations, confetti, pagination and state management.",
    //   link: "#projects",
    // },
    // {
    //   title: "Cross-Platform File Manager",
    //   type: "Flutter",
    //   img: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=1200&q=80",
    //   description:
    //     "A next-gen unified file manager for Android & iOS with media_store_plus and modern architecture.",
    //   link: "#projects",
    // },
  ];

  const experiences = [
    {
      role: "Mobile Application Developer",
      company: "Agile Infoways Pvt Ltd",
      period: "2021 — Present",
      details:
        "Building scalable Flutter apps, native integrations, background services, offline-first systems.",
    },
  ];

  const skills = [
    "Flutter",
    "Dart",
    "Swift (iOS native)",
    "Kotlin (Android native)",
    "REST + Dio",
    "Room & Core Data",
    "Provider · GetX · BLoC",
    "Git · CI/CD",
  ];

  const navItems = ["About", "Projects", "Experience", "Contact"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100 antialiased overflow-x-hidden">
      {/* HEADER */}
      <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between sticky top-0 backdrop-blur-xl bg-white/5 border-b border-white/10 rounded-b-2xl z-50 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl overflow-hidden ring-4 ring-indigo-500 shadow-lg relative">
            <Image
              src="https://drive.google.com/uc?export=view&id=1xkWXhmwt4u19t-fjVJM3uLF8N70I6EWD"
              alt="Harsh Soni"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Harsh Soni</h1>
            <p className="text-sm text-indigo-300">
              Mobile Developer · Flutter · 4 years
            </p>
          </div>
        </div>

        <nav className="hidden sm:flex gap-6 text-sm">
          {navItems.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="hover:text-indigo-400 transition"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* HERO */}
        <section className="grid md:grid-cols-2 gap-10 items-center py-20">
          <div className="space-y-6">
            <p className="text-indigo-400 font-semibold tracking-wide">
              Hello — I am
            </p>
            <h2 className="text-5xl font-extrabold leading-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Harsh Soni
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              A mobile developer crafting modern Flutter applications with smooth
              native integrations, background services, offline-first
              architecture and performance-focused design.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="mailto:harshsoni15122000@gmail.com"
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-xl shadow-lg shadow-indigo-600/30 transition"
              >
                Contact Me
              </a>

              <a
                href="https://www.linkedin.com/in/harsh-soni-71b847249"
                target="_blank"
                rel="noreferrer"
                className="border border-indigo-500 text-indigo-300 hover:bg-indigo-500/20 px-5 py-3 rounded-xl transition"
              >
                LinkedIn
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6">
              {[
                { label: "Experience", value: "4 yrs" },
                { label: "Focus", value: "Mobile Apps" },
                // { label: "Available", value: "Freelance" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10 shadow"
                >
                  <p className="text-sm text-gray-400">{card.label}</p>
                  <p className="text-xl font-semibold mt-1">{card.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group">
            <div className="absolute inset-0 blur-3xl bg-indigo-600/20 rounded-3xl group-hover:bg-purple-600/20 transition" />
            <Image
              src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=1200&q=80"
              width={800}
              height={600}
              className="relative rounded-3xl shadow-2xl border border-white/10"
              alt="coding"
            />
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-20">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-6">
              <h3 className="text-3xl font-bold">About Me</h3>
              <p className="text-gray-300 leading-relaxed">
                I am Harsh — a dedicated mobile developer specializing in Flutter
                and native mobile capabilities. I build reliable background
                services, smooth animations, offline-first architecture, and
                scalable codebases.
              </p>

              <h4 className="text-xl font-semibold">Highlighted Work</h4>
              <ul className="list-disc ml-6 text-gray-300 space-y-2">
                <li>
                  Background location + offline sync with retry logic and native
                  APIs.
                </li>
                <li>
                  Cross-platform file manager supporting Android 9 — Android
                  13+.
                </li>
                <li>
                  Gamified rewards UI with scratch-card and confetti animations.
                </li>
              </ul>
            </div>

            <aside className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl">
              <h4 className="text-xl font-semibold">Skills</h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1 rounded-full bg-indigo-600/20 text-indigo-200 border border-indigo-500/30 text-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* PROJECTS */}
        {/* <section id="projects" className="py-20">
          <h3 className="text-3xl font-bold">Projects</h3>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((p) => (
              <article
                key={p.title}
                className="bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 shadow-xl hover:scale-[1.02] transition-transform"
              >
                <Image
                  src={p.img}
                  width={600}
                  height={400}
                  className="h-48 w-full object-cover"
                  alt={p.title}
                />
                <div className="p-6 space-y-2">
                  <h5 className="text-xl font-semibold">{p.title}</h5>
                  <p className="text-indigo-300 text-sm">{p.type}</p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {p.description}
                  </p>
                  <a
                    href={p.link}
                    className="inline-block text-indigo-400 hover:underline text-sm pt-3"
                  >
                    View details →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section> */}

        {/* EXPERIENCE */}
        <section id="experience" className="py-20">
          <h3 className="text-3xl font-bold">Work Experience</h3>
          <div className="mt-8 space-y-6">
            {experiences.map((e) => (
              <div
                key={e.company}
                className="bg-white/5 p-6 rounded-2xl shadow-xl border border-white/10"
              >
                <h4 className="font-semibold text-lg">{e.role}</h4>
                <p className="text-indigo-300">{e.company}</p>
                <p className="text-sm text-gray-400 mt-1">{e.period}</p>

                <p className="mt-4 text-gray-300">{e.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20">
          <h3 className="text-3xl font-bold">Get in touch</h3>
          <div className="mt-6 grid md:grid-cols-2 gap-6 items-start">
            <div className="bg-white/5 p-6 rounded-xl border border-white/10">
              <h4 className="font-semibold">Lets build something together</h4>

              <p className="mt-2 text-gray-300 text-sm">Email me at</p>
              <a
                href="mailto:harshsoni15122000@gmail.com"
                className="text-indigo-300 font-medium"
              >
                harshsoni15122000@gmail.com
              </a>

              <div className="mt-4">
                <p className="text-sm text-gray-300">Find me on LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/harsh-soni-71b847249"
                  target="_blank"
                  className="text-indigo-300 font-medium"
                >
                  linkedin.com/in/harsh-soni-71b847249
                </a>
              </div>

              <div className="mt-6">
                <a
                  href="/resume.pdf"
                  className="inline-block px-4 py-2 rounded-lg border border-indigo-200 hover:bg-indigo-50 text-sm"
                >
                  Download Resume
                </a>
              </div>
            </div>

            <form
              className="bg-white/5 p-6 rounded-xl border border-white/10"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const name = data.get("name");
                const message = data.get("message");

                window.location.href = `mailto:harshsoni15122000@gmail.com?subject=Portfolio%20Contact%20from%20${encodeURIComponent(
                  String(name)
                )}&body=${encodeURIComponent(String(message))}`;
              }}
            >
              <label className="block text-sm text-gray-300">Name</label>
              <input
                name="name"
                required
                className="w-full mt-2 p-3 rounded-md border bg-black/20"
              />

              <label className="block text-sm text-gray-300 mt-4">Message</label>
              <textarea
                name="message"
                required
                className="w-full mt-2 p-3 rounded-md border h-28 bg-black/20"
              />

              <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg">
                Send
              </button>
            </form>
          </div>
        </section>

        <footer className="py-8 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Harsh Soni — Mobile Developer.
        </footer>
      </main>
    </div>
  );
}
