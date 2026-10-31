export type Destination = string | null;
export type CaseStudy = { id: string; image: string | null; tags: string[]; title: string; secondaryText: string; destination: Destination };
export type Testimonial = { id: string; quote: string; author: string; profileUrl: Destination; image: string | null };
// Null values deliberately keep unprovided assets and destinations unconfigured.
export const portfolio = {
  name: 'Kimberly Ukura', location: 'Manchester, UK', experienceLabel: '4+ years of experience',
  introduction: 'I use research, systems thinking, and product strategy to help teams create experiences that work for users and business.',
  resumeUrl: null as Destination, email: null as string | null, linkedInUrl: null as Destination,
  portrait: null as string | null,
  about: ['About copy to be supplied.', 'Additional about copy to be supplied.'],
  aboutButtonLabel: 'Read CV',
  logos: Array.from({length: 6}, (_, i) => ({id: `logo-${i + 1}`, asset: null as string | null, label: `Logo ${i + 1}`})),
  caseStudies: Array.from({length: 3}, (_, i): CaseStudy => ({id: `project-${i + 1}`, image: null, tags: ['Mobile', 'Fintech', 'UX research'], title: 'Title', secondaryText: 'Title', destination: null})),
  testimonials: [] as Testimonial[],
  experience: Array.from({length: 4}, (_, i) => ({id: `role-${i + 1}`, role: 'Role', company: 'Company', dates: 'Month, Year - month, year', duration: 'Total number of time'})),
};
