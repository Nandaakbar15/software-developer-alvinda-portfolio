import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'About',
      href: getPermalink('/#features'),
    },
    {
      text: 'Projects',
      href: getPermalink('/#projects'),
    },
    {
      text: 'Experience',
      href: getPermalink('/#story'),
    },
    {
      text: 'Contact',
      href: getPermalink('/#contact'),
    },
  ],
};

export const footerData = {
  socialLinks: [
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/alvindaakbar1933/' },
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/Nandaakbar15' },
    {
      ariaLabel: 'Linkedin',
      icon: 'tabler:brand-linkedin',
      href: 'https://www.linkedin.com/in/alvinda-akbar-ba05322b2/',
    },
  ],
  footNote: `
    Al-Vinda Akbar Geannasech - 2026
  `,
};
