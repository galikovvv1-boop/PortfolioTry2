import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { portfolioConfig } from '../config';

export default function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const items = itemRefs.current.filter(Boolean) as HTMLDivElement[];
    const observers: IntersectionObserver[] = [];

    items.forEach((item, index) => {
      gsap.set(item, { opacity: 0, y: 60 });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.to(item, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                delay: index * 0.15,
                ease: 'power3.out',
              });
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(item);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      style={{
        padding: '150px 5vw',
        background: '#0a0a0a',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {portfolioConfig.sectionLabel && (
          <div
            className="mb-6"
            style={{
              fontFamily: "'GeistMono', monospace",
              fontSize: 12,
              fontWeight: 300,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#ccff00',
              opacity: 0.7,
            }}
          >
            {portfolioConfig.sectionLabel}
          </div>
        )}
        <div
          className="mb-20"
          style={{
            width: '100%',
            height: 1,
            background: 'rgba(255, 255, 255, 0.1)',
          }}
        />

        <div className="flex flex-col" style={{ gap: 120 }}>
          {portfolioConfig.items.map((project, i) => (
            <div
              key={project.slug}
              ref={(el) => { itemRefs.current[i] = el; }}
              className="flex flex-col"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Project header */}
              <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-6" style={{ gap: 16 }}>
                <div>
                  <h3
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontWeight: 400,
                      fontSize: 'clamp(32px, 4vw, 64px)',
                      lineHeight: 1.1,
                      letterSpacing: '-1.5px',
                      color: hoveredIndex === i ? '#ccff00' : '#ffffff',
                      margin: '0 0 8px 0',
                      transition: 'color 0.4s ease',
                    }}
                  >
                    {project.title}
                  </h3>
                  <span
                    style={{
                      fontFamily: "'GeistMono', monospace",
                      fontSize: 13,
                      fontWeight: 300,
                      color: '#999999',
                      letterSpacing: '0.5px',
                    }}
                  >
                    {project.category}
                  </span>
                </div>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 200,
                    fontSize: 16,
                    lineHeight: 1.7,
                    color: '#dadada',
                    margin: 0,
                    maxWidth: 480,
                    textWrap: 'pretty',
                  }}
                >
                  {project.description}
                </p>
              </div>

              {/* Iframe preview */}
              <div
                className="relative w-full overflow-hidden"
                style={{
                  aspectRatio: '16/9',
                  border: hoveredIndex === i ? '1px solid rgba(204, 255, 0, 0.4)' : '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 2,
                  transition: 'border-color 0.4s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease',
                  transform: hoveredIndex === i ? 'scale(1.003)' : 'scale(1)',
                  boxShadow: hoveredIndex === i
                    ? '0 0 60px rgba(204, 255, 0, 0.08), 0 20px 60px rgba(0, 0, 0, 0.5)'
                    : '0 4px 30px rgba(0, 0, 0, 0.3)',
                }}
              >
                <iframe
                  src={project.iframeUrl}
                  title={project.title}
                  scrolling="yes"
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    display: 'block',
                    background: '#ffffff',
                  }}
                />
              </div>

              {/* Bottom bar: stack + GitHub link */}
              <div
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-5"
                style={{ gap: 12 }}
              >
                {/* Tech stack */}
                <span
                  style={{
                    fontFamily: "'GeistMono', monospace",
                    fontSize: 11,
                    letterSpacing: '1px',
                    color: hoveredIndex === i ? '#ccff00' : '#666',
                    transition: 'color 0.3s ease',
                  }}
                >
                  {project.stack}
                </span>

                {/* Links row */}
                <div className="flex items-center" style={{ gap: 20 }}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center"
                    style={{
                      gap: 6,
                      color: hoveredIndex === i ? '#ccff00' : '#999',
                      fontFamily: "'GeistMono', monospace",
                      fontSize: 12,
                      fontWeight: 300,
                      letterSpacing: '0.5px',
                      textDecoration: 'none',
                      transition: 'color 0.3s ease',
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    GitHub
                  </a>
                  <a
                    href={project.iframeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center"
                    style={{
                      gap: 6,
                      color: hoveredIndex === i ? '#ccff00' : '#999',
                      fontFamily: "'GeistMono', monospace",
                      fontSize: 12,
                      fontWeight: 300,
                      letterSpacing: '0.5px',
                      textDecoration: 'none',
                      transition: 'color 0.3s ease',
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M1 11L11 1M11 1H3M11 1V9" />
                    </svg>
                    Открыть сайт
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
