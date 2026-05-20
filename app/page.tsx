const projects = [
  {
    title: "Landing page cafenea",
    description:
      "Site de prezentare responsive pentru o cafenea locală, cu meniu, program și formular de rezervări.",
    tags: ["HTML", "CSS", "Responsive"],
    demo: "/demos/cafenea/index.html",
  },
  {
    title: "Aplicație task-uri",
    description: "Listă de sarcini în browser cu salvare locală, filtre și mod întunecat.",
    tags: ["JavaScript", "LocalStorage", "UI"],
    demo: "/demos/taskuri/index.html",
  },
  {
    title: "Portofoliu fotograf",
    description: "Galerie minimalistă cu grid fluid, lightbox și optimizare pentru mobil.",
    tags: ["CSS Grid", "Animații", "A11y"],
    demo: "/demos/fotograf/index.html",
  },
];

const skills = [
  {
    title: "Front-end",
    description: "HTML, CSS, JavaScript, accesibilitate, design responsive",
  },
  {
    title: "Design",
    description: "Layout, tipografie, palete de culori, prototipare în Figma",
  },
  {
    title: "Unelte",
    description: "Git, VS Code, Cursor, Chrome DevTools",
  },
  {
    title: "Soft skills",
    description: "Comunicare, organizare, învățare continuă, lucru în echipă",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#continut">
        Sari la conținut
      </a>

      <header className="sticky top-0 z-50 h-[4.5rem] border-b border-white/10 bg-[#0c0f14]/85 backdrop-blur">
        <nav
          className="mx-auto flex h-full w-full max-w-6xl items-center justify-between px-6"
          aria-label="Navigare principală"
        >
          <a href="#" className="text-xl font-bold tracking-wide text-[var(--text)]">
            5BORNYC
          </a>

          <ul className="hidden items-center gap-8 text-sm font-medium text-[var(--text-muted)] md:flex">
            <li><a className="hover:text-[var(--text)]" href="#despre">Despre</a></li>
            <li><a className="hover:text-[var(--text)]" href="#proiecte">Proiecte</a></li>
            <li><a className="hover:text-[var(--text)]" href="#abilitati">Abilități</a></li>
            <li><a className="hover:text-[var(--text)]" href="#contact">Contact</a></li>
          </ul>

          <details className="relative md:hidden">
            <summary className="cursor-pointer list-none rounded-lg border border-white/15 px-3 py-2 text-sm">
              Meniu
            </summary>
            <ul className="absolute right-0 mt-2 w-44 rounded-xl border border-white/10 bg-[var(--bg-alt)] p-2 text-sm">
              <li><a className="block rounded-md px-3 py-2 hover:bg-white/5" href="#despre">Despre</a></li>
              <li><a className="block rounded-md px-3 py-2 hover:bg-white/5" href="#proiecte">Proiecte</a></li>
              <li><a className="block rounded-md px-3 py-2 hover:bg-white/5" href="#abilitati">Abilități</a></li>
              <li><a className="block rounded-md px-3 py-2 hover:bg-white/5" href="#contact">Contact</a></li>
            </ul>
          </details>
        </nav>
      </header>

      <main id="continut">
        <section className="mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-[var(--accent)]">
              Portofoliu personal
            </p>
            <h1 className="font-serif-custom mb-6 text-5xl leading-tight md:text-6xl">
              Salut, sunt <span className="italic text-[var(--accent)]">Dumitrica Claudiu</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg text-[var(--text-muted)]">
              Dezvoltator web pasionat de interfețe clare, cod curat și experiențe digitale care fac diferența.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#proiecte"
                className="rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#0c0f14] transition hover:bg-[var(--accent-dim)]"
              >
                Vezi proiectele
              </a>
              <a
                href="#contact"
                className="rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Contactează-mă
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="grid h-64 w-64 place-items-center rounded-full bg-[var(--surface)] ring-4 ring-[var(--accent)]/40 md:h-72 md:w-72">
              <span className="text-4xl font-bold tracking-wide text-[var(--text-muted)]">5BORNYC</span>
            </div>
          </div>
        </section>

        <section id="despre" className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <header className="mb-10 max-w-2xl">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">Despre mine</p>
              <h2 className="font-serif-custom text-4xl md:text-5xl">Cine sunt</h2>
            </header>

            <div className="grid gap-6 md:grid-cols-2 md:gap-x-12">
              <p className="text-[var(--text-muted)]">
                Sunt profesionist în domeniul tehnologiei, cu interes pentru front-end și design UI.
                Îmi place să transform idei în site-uri funcționale, accesibile și plăcute de folosit.
              </p>
              <p className="text-[var(--text-muted)]">
                În timpul liber experimentez cu proiecte personale, învăț tehnologii noi și contribui la comunități
                locale de programare. Caut mereu oportunități de colaborare și proiecte cu impact real.
              </p>

              <ul className="mt-2 flex flex-wrap gap-x-8 gap-y-4 rounded-2xl border border-white/10 bg-[var(--surface)] p-6 md:col-span-2">
                <li className="text-[var(--text-muted)]"><strong className="text-[var(--text)]">Locație:</strong> București, România</li>
                <li className="text-[var(--text-muted)]"><strong className="text-[var(--text)]">Disponibilitate:</strong> Freelance și proiecte</li>
                <li className="text-[var(--text-muted)]"><strong className="text-[var(--text)]">Limbi:</strong> Română, Engleză</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="proiecte" className="border-y border-white/10 bg-[var(--bg-alt)] px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <header className="mb-10 max-w-2xl">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">Lucrări selectate</p>
              <h2 className="font-serif-custom text-4xl md:text-5xl">Proiecte</h2>
            </header>

            <div className="grid gap-6 md:grid-cols-3">
              {projects.map((project, i) => (
                <article
                  key={project.title}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[var(--surface)] transition hover:-translate-y-1 hover:border-[var(--accent)]/35"
                >
                  <div
                    className="h-40"
                    style={{
                      background:
                        i === 0
                          ? "linear-gradient(145deg, #2d1f0f 0%, #6b4423 50%, #c4a574 100%)"
                          : i === 1
                            ? "linear-gradient(145deg, #0f172a 0%, #1e3a5f 50%, #38bdf8 100%)"
                            : "linear-gradient(145deg, #1a1a2e 0%, #4a1942 50%, #e879a0 100%)",
                    }}
                  />
                  <div className="flex h-[calc(100%-10rem)] flex-col gap-3 p-6">
                    <h3 className="text-xl">{project.title}</h3>
                    <p className="flex-1 text-sm text-[var(--text-muted)]">{project.description}</p>
                    <ul className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <li key={tag} className="rounded-full bg-black/25 px-3 py-1 text-xs font-semibold text-[var(--text-muted)]">
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-1 flex gap-5 text-sm font-semibold">
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:text-[var(--accent-dim)]">
                        Demo
                      </a>
                      <a href="#" className="text-[var(--accent)] hover:text-[var(--accent-dim)]">
                        GitHub
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="abilitati" className="px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <header className="mb-10 max-w-2xl">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">Ce folosesc</p>
              <h2 className="font-serif-custom text-4xl md:text-5xl">Abilități</h2>
            </header>

            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((skill) => (
                <li key={skill.title} className="rounded-2xl border border-white/10 bg-[var(--surface)] p-6 transition hover:border-[var(--accent)]/35">
                  <h3 className="mb-2 text-base text-[var(--accent)]">{skill.title}</h3>
                  <p className="text-sm text-[var(--text-muted)]">{skill.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="px-6 pb-24 pt-20">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
            <header className="max-w-xl">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">Hai să vorbim</p>
              <h2 className="font-serif-custom text-4xl md:text-5xl">Contact</h2>
              <p className="mt-4 text-[var(--text-muted)]">
                Ai un proiect sau o întrebare? Scrie-mi — răspund de obicei în 24–48 de ore.
              </p>
            </header>

            <form className="flex flex-col gap-5" action="mailto:email@exemplu.ro" method="post" encType="text/plain">
              <div className="flex flex-col gap-2">
                <label htmlFor="nume" className="text-sm font-semibold text-[var(--text-muted)]">Nume</label>
                <input
                  id="nume"
                  name="nume"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Ion Popescu"
                  className="rounded-xl border border-white/10 bg-[var(--surface)] px-4 py-3 text-sm outline-none placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent)]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-semibold text-[var(--text-muted)]">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="ion@exemplu.ro"
                  className="rounded-xl border border-white/10 bg-[var(--surface)] px-4 py-3 text-sm outline-none placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent)]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="mesaj" className="text-sm font-semibold text-[var(--text-muted)]">Mesaj</label>
                <textarea
                  id="mesaj"
                  name="mesaj"
                  rows={5}
                  required
                  placeholder="Descrie pe scurt proiectul tău..."
                  className="min-h-32 resize-y rounded-xl border border-white/10 bg-[var(--surface)] px-4 py-3 text-sm outline-none placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                className="w-fit rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#0c0f14] transition hover:bg-[var(--accent-dim)]"
              >
                Trimite mesajul
              </button>

              <p className="text-sm text-[var(--text-muted)]">
                Sau scrie direct la{" "}
                <a className="font-medium text-[var(--accent)]" href="mailto:dumtricaclaudiu93@gmail.ro">
                  dumtricaclaudiu93@gmail.ro
                </a>
                .
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-8 text-sm text-[var(--text-muted)] md:flex-row">
        <p>© 2026 5BORNYC. Toate drepturile rezervate.</p>
        <ul className="flex gap-6">
          <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)]">GitHub</a></li>
          <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-[var(--accent)]">LinkedIn</a></li>
          <li><a href="mailto:email@exemplu.ro" className="text-[var(--accent)]">Email</a></li>
        </ul>
      </footer>
    </>
  );
}
