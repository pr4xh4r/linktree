export interface LinkItem {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  kind: 'portfolio' | 'buildx' | 'github' | 'twitter' | 'linkedin' | 'instagram' | 'email';
}

export const ME_CARDS_DATA = {
  profile: {
    name: 'Prakhar',
    handle: 'pr4xh4r',
    role: 'Physical AI Developer · Founder at Build X',
    bio: 'Build x that helps !!',
    email: 'pr4xh4r@gmail.com',
    portfolioUrl: 'https://pr4xh4r.github.io/portfolio-professional/',
    githubUrl: 'https://github.com/pr4xh4r',
    linkedinUrl: 'https://linkedin.com/in/pr4xh4r',
    twitterUrl: 'https://x.com/pr4xh4r',
    instagramUrl: 'https://instagram.com/pr4xh4r',
  },

  links: [
    {
      id: 'link-portfolio',
      label: 'Portfolio',
      subtitle: 'Projects, hardware builds & experience',
      href: 'https://pr4xh4r.github.io/portfolio-professional/',
      kind: 'portfolio',
    },
    {
      id: 'link-buildx',
      label: 'Build x',
      subtitle: 'Build x that helps · Community projects',
      href: 'https://github.com/pr4xh4r',
      kind: 'buildx',
    },
    {
      id: 'link-github',
      label: 'GitHub',
      subtitle: 'github.com/pr4xh4r',
      href: 'https://github.com/pr4xh4r',
      kind: 'github',
    },
    {
      id: 'link-twitter',
      label: 'X (Twitter)',
      subtitle: 'x.com/pr4xh4r',
      href: 'https://x.com/pr4xh4r',
      kind: 'twitter',
    },
    {
      id: 'link-linkedin',
      label: 'LinkedIn',
      subtitle: 'linkedin.com/in/pr4xh4r',
      href: 'https://linkedin.com/in/pr4xh4r',
      kind: 'linkedin',
    },
    {
      id: 'link-instagram',
      label: 'Instagram',
      subtitle: 'instagram.com/pr4xh4r',
      href: 'https://instagram.com/pr4xh4r',
      kind: 'instagram',
    },
    {
      id: 'link-email',
      label: 'Email',
      subtitle: 'pr4xh4r@gmail.com',
      href: 'mailto:pr4xh4r@gmail.com',
      kind: 'email',
    },
  ] as LinkItem[],
};
