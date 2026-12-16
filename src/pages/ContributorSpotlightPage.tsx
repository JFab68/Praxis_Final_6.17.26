import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Calendar, ExternalLink } from 'lucide-react';
import { getContributor } from '../data/contributors';
import { getArticlesByAuthor } from '../data/articles';
import SEOHead from '../components/SEOHead';
import PageHero from '../components/PageHero';

gsap.registerPlugin(ScrollTrigger);

export default function ContributorSpotlightPage() {
  const { slug } = useParams<{ slug: string }>();
  const contentRef = useRef<HTMLDivElement>(null);
  const contributor = slug ? getContributor(slug) : undefined;
  const articles = slug ? getArticlesByAuthor(slug) : [];

  useEffect(() => {
    const content = contentRef.current;
    if (!content || !contributor) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.querySelectorAll('.reveal-up'),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: content, start: 'top 80%', toggleActions: 'play none none none' },
        }
      );
    });
    return () => ctx.revert();
  }, [contributor]);

  if (!contributor) {
    return (
      <div style={{ position: 'relative', zIndex: 2, background: '#050A0F', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', padding: '120px 24px' }}>
          <h1 className="font-serif-display" style={{ fontSize: 'clamp(24px, 3vw, 40px)', fontWeight: 300, color: '#ffffff', marginBottom: '16px' }}>
            Contributor Not Found
          </h1>
          <p className="font-sans-body" style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '32px' }}>
            This Voices spotlight does not exist or has been moved.
          </p>
          <Link to="/voices" className="btn-praxis">← Back to Voices</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', zIndex: 2, background: '#050A0F' }}>
      <SEOHead
        title={contributor.seoTitle}
        description={contributor.seoDescription}
        path={`/voices/${contributor.slug}`}
        ogImage={contributor.image}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: contributor.name,
          description: contributor.shortBio,
          image: `https://praxisinitiative.org${contributor.image}`,
          url: `https://praxisinitiative.org/voices/${contributor.slug}`,
          ...(contributor.website ? { sameAs: [contributor.website.url] } : {}),
          ...(contributor.email ? { email: contributor.email } : {}),
          jobTitle: contributor.role,
          worksFor: { '@type': 'Organization', name: 'Praxis Initiative' },
        }}
      />

      <PageHero
        eyebrow="Voices Spotlight"
        title={contributor.name}
        subtitle={contributor.role}
        backgroundImage="/images/coalition-meeting.webp"
        gradientAccent="#008C8C"
      />

      <section ref={contentRef} style={{ paddingBottom: '120px' }}>
        <div className="content-container">
          <div className="reveal-up" style={{ marginBottom: '32px' }}>
            <Link
              to="/voices"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: 'rgba(255,255,255,0.5)',
                textDecoration: 'none',
                fontSize: '13px',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              <ArrowLeft size={14} /> All Voices
            </Link>
          </div>

          <div
            className="reveal-up spotlight-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(220px, 340px) 1fr',
              gap: '48px',
              alignItems: 'start',
              marginBottom: '80px',
            }}
          >
            <div>
              <img
                src={contributor.image}
                alt={contributor.name}
                style={{
                  width: '100%',
                  aspectRatio: '4/5',
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  borderRadius: '6px',
                  border: '1px solid rgba(255,255,255,0.12)',
                  filter: 'brightness(1.05) contrast(1.02)',
                }}
              />
              <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {contributor.website && (
                  <a
                    href={contributor.website.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: '#00CCCC',
                      textDecoration: 'none',
                      fontSize: '14px',
                    }}
                  >
                    {contributor.website.label} <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>

            <div>
              <p
                className="font-mono-data"
                style={{ fontSize: '11px', letterSpacing: '0.15em', color: '#008C8C', textTransform: 'uppercase', marginBottom: '16px' }}
              >
                Spotlight
              </p>
              <h2 className="font-serif-display" style={{ fontSize: 'clamp(26px, 3vw, 36px)', fontWeight: 300, color: '#ffffff', marginBottom: '24px', lineHeight: 1.2 }}>
                Introducing {contributor.name.split(' ')[0]}
              </h2>
              <div className="font-sans-body" style={{ fontSize: '16px', lineHeight: 1.9, color: 'rgba(255,255,255,0.75)', display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {contributor.bioParagraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal-up">
            <h2 className="font-serif-display" style={{ fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: 300, color: '#ffffff', marginBottom: '12px' }}>
              Articles by {contributor.name}
            </h2>
            <p className="font-sans-body" style={{ fontSize: '15px', color: 'rgba(255,255,255,0.55)', marginBottom: '36px', maxWidth: '640px' }}>
              Guest writing and community perspectives published through Praxis Voices.
            </p>

            {articles.length === 0 ? (
              <p className="font-sans-body" style={{ color: 'rgba(255,255,255,0.5)' }}>More articles coming soon.</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
                {articles.map((article) => (
                  <Link
                    key={article.slug}
                    to={`/news/${article.slug}`}
                    style={{
                      display: 'block',
                      textDecoration: 'none',
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '6px',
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
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover' }}
                    />
                    <div style={{ padding: '24px' }}>
                      <span className="font-mono-data" style={{ fontSize: '10px', letterSpacing: '0.15em', color: '#008C8C', textTransform: 'uppercase' }}>
                        {article.category}
                      </span>
                      <h3 className="font-serif-display" style={{ fontSize: '18px', fontWeight: 400, color: '#ffffff', marginTop: '8px', marginBottom: '10px', lineHeight: 1.35 }}>
                        {article.title}
                      </h3>
                      <p className="font-sans-body" style={{ fontSize: '13px', lineHeight: 1.65, color: 'rgba(255,255,255,0.55)', marginBottom: '16px' }}>
                        {article.excerpt}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Calendar size={12} style={{ color: 'rgba(255,255,255,0.4)' }} />
                          <span className="font-sans-body" style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                            {new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                          </span>
                        </div>
                        <span style={{ color: '#008C8C', display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
                          Read <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .spotlight-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
        }
      `}</style>
    </div>
  );
}
