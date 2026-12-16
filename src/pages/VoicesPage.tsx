import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageQuote from '../components/PageQuote';
import SEOHead from '../components/SEOHead';
import { getAllContributors } from '../data/contributors';
import { getArticlesByAuthor } from '../data/articles';

gsap.registerPlugin(ScrollTrigger);

export default function VoicesPage() {
  const contentRef = useRef<HTMLDivElement>(null);
  const contributors = getAllContributors();

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.querySelectorAll('.voice-card'),
        { y: 28 },
        {
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: content, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div style={{ position: 'relative', zIndex: 2, background: '#050A0F' }}>
      <SEOHead
        title="Voices"
        description="Guest essays and community perspectives from Praxis advocates, volunteers, and partners — starting with Spotlight features from people shaping Arizona reform."
        path="/voices"
      />
      <PageHero
        eyebrow="Community Perspectives"
        title="Voices"
        subtitle="Guest writing from Praxis advocates, volunteers, and partners — stories and insights from people closest to the work of reintegration and reform."
        backgroundImage="/images/storytelling.webp"
        gradientAccent="#008C8C"
      />
      <PageQuote
        quote="Returning home with a need for support does not mean returning home without abilities, knowledge or resourcefulness."
        attribution="Nancy Atchue"
        accentColor="#008C8C"
      />

      <section ref={contentRef} style={{ paddingBottom: '120px' }}>
        <div className="content-container">
          <p className="font-sans-body" style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255,255,255,0.65)', maxWidth: '720px', marginBottom: '48px' }}>
            Praxis Voices features guest essays from advocates, volunteers, and partners — people whose experience and insight deepen the conversation about reintegration, recovery, and reform in Arizona.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '28px' }}>
            {contributors.map((person) => {
              const count = getArticlesByAuthor(person.slug).length;
              return (
                <Link
                  key={person.slug}
                  to={`/voices/${person.slug}`}
                  className="voice-card"
                  style={{
                    display: 'block',
                    textDecoration: 'none',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    transition: 'border-color 0.3s ease, transform 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(0,140,140,0.35)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <img
                    src={person.image}
                    alt={person.name}
                    loading="lazy"
                    style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', objectPosition: 'top center' }}
                  />
                  <div style={{ padding: '28px' }}>
                    <p className="font-mono-data" style={{ fontSize: '10px', letterSpacing: '0.15em', color: '#008C8C', textTransform: 'uppercase', marginBottom: '8px' }}>
                      Spotlight
                    </p>
                    <h2 className="font-serif-display" style={{ fontSize: '24px', fontWeight: 400, color: '#ffffff', marginBottom: '6px' }}>
                      {person.name}
                    </h2>
                    <p className="font-mono-data" style={{ fontSize: '11px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', marginBottom: '14px' }}>
                      {person.role}
                    </p>
                    <p className="font-sans-body" style={{ fontSize: '14px', lineHeight: 1.7, color: 'rgba(255,255,255,0.65)', marginBottom: '20px' }}>
                      {person.shortBio}
                    </p>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#00CCCC', fontSize: '13px' }}>
                      {count} article{count === 1 ? '' : 's'} <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div style={{ marginTop: '64px', textAlign: 'center' }}>
            <Link to="/news" className="btn-praxis">
              Browse all News & Voices <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
