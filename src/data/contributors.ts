/**
 * Guest contributors and advocates who publish Voices pieces.
 *
 * To add a new contributor:
 * 1. Add an entry here (bio from their own materials only — do not invent facts).
 * 2. Save their portrait under /public/images/contributors/<slug>.webp
 * 3. Set `authorSlug` on articles in articles.ts to this slug.
 * 4. Add `/voices/<slug>` to PRERENDER_ROUTES (via contributors map) and sitemap.xml.
 */
export interface Contributor {
  slug: string;
  name: string;
  role: string;
  image: string;
  /** Short blurb used in article bylines and cards. */
  shortBio: string;
  /** Full spotlight bio paragraphs — sourced, not invented. */
  bioParagraphs: string[];
  website?: { label: string; url: string };
  email?: string;
  seoTitle: string;
  seoDescription: string;
}

const contributors: Contributor[] = [
  {
    slug: 'nancy-atchue',
    name: 'Nancy Atchue',
    role: 'Praxis Advocate & Volunteer',
    image: '/images/contributors/nancy-atchue.webp',
    shortBio:
      'Founder of Rooted Practice and At The Crossroads Therapy; U.S. Army veteran, Licensed Associate Addiction Counselor, and Praxis advocate writing about reintegration, recovery, and healthy support.',
    bioParagraphs: [
      'Nancy Atchue, LAAC, AADC, is the founder of At The Crossroads Therapy and Rooted Practice, two sister ventures dedicated to raising the standard of addiction and mental health care. A Licensed Associate Addiction Counselor, Certified Clinical Trauma Professional, and Motivational Interviewing practitioner, she brings more than fifteen years of experience in substance use treatment, trauma recovery, and group counseling across residential, IOP, PHP, and private practice settings.',
      'Through At The Crossroads Therapy, Nancy provides telehealth-based addiction and trauma therapy with a special focus on veterans, first responders, and others in high-stress careers. A U.S. Army veteran and former law enforcement professional herself, she offers clients a therapist who understands the culture, pressures, and stigma around seeking help from the inside out. Her work is grounded in CBT, trauma-informed care, and deeply practical, skills-focused interventions that help clients break cycles of addiction, process moral injury and PTSD, and rebuild relationships and purpose.',
      'As founder and curriculum architect of Rooted Practice, Nancy designs evidence-based, SAMHSA-aligned group curricula, facilitator guides, and training tools that integrate co-occurring mental health and substance use treatment. Rooted Practice resources support thousands of sessions and hundreds of clinicians across multiple levels of care, helping programs deliver consistent, trauma-informed, recovery-oriented groups without burning out their staff. Nancy holds a Master of Science in Addiction Counseling (Magna Cum Laude) and a Master of Arts in Sociological Practice (Summa Cum Laude), and is licensed or credentialed to provide addiction treatment in Arizona, California, and Alaska.',
      'At Praxis Initiative, Nancy serves as an advocate and volunteer, contributing writing and perspectives that connect reintegration, behavioral health, and the dignity of people coming home.',
    ],
    website: { label: 'rooted-practice.com', url: 'https://rooted-practice.com/' },
    email: 'nancy@rooted-practice.com',
    seoTitle: 'Nancy Atchue — Voices Spotlight | Praxis Initiative',
    seoDescription:
      'Meet Nancy Atchue, Praxis advocate and volunteer, U.S. Army veteran, and founder of Rooted Practice and At The Crossroads Therapy. Read her guest articles on reintegration and support.',
  },
];

export default contributors;

export function getContributor(slug: string): Contributor | undefined {
  return contributors.find((c) => c.slug === slug);
}

export function getAllContributors(): Contributor[] {
  return [...contributors];
}
