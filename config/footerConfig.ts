import { FooterConfig } from '@/types/header';

// Default footer configuration
export const defaultFooterConfig: FooterConfig = {
  backgroundColor: 'blue-600',
  textColor: 'white',
  logo: {
    src: '/logoheader.png',
    alt: 'LEGION Logo',
    width: 120,
    height: 40,
    href: '/'
  },
  sections: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/features', type: 'link' as const },
        { label: 'Pricing', href: '/pricing', type: 'link' as const },
        { label: 'Documentation', href: '/docs', type: 'link' as const },
        { label: 'API', href: '/api', type: 'link' as const }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about', type: 'link' as const },
        { label: 'Blog', href: '/blog', type: 'link' as const },
        { label: 'Careers', href: '/careers', type: 'link' as const },
        { label: 'Contact', href: '/contact', type: 'link' as const }
      ]
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: '/help', type: 'link' as const },
        { label: 'Community', href: '/community', type: 'link' as const },
        { label: 'Status', href: '/status', type: 'link' as const },
        { label: 'Security', href: '/security', type: 'link' as const }
      ]
    }
  ],
  socialLinks: [
    { label: 'Twitter', href: 'https://twitter.com', type: 'social' as const, icon: 'twitter' },
    { label: 'LinkedIn', href: 'https://linkedin.com', type: 'social' as const, icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com', type: 'social' as const, icon: 'github' },
    { label: 'Discord', href: 'https://discord.com', type: 'social' as const, icon: 'discord' }
  ],
  copyright: {
    text: '© 2024 LEGION. All rights reserved.',
    year: 2024
  },
  layout: {
    logoPosition: 'left' as const,
    sectionsPosition: 'right' as const,
    spacing: 'normal' as const
  },
  padding: {
    horizontal: 'px-6 lg:px-8',
    vertical: 'py-12'
  },
  borderRadius: 'rounded-none',
  shadow: false
};

// Alternative footer configurations
export const alternativeFooterConfigs = {
  // Centered layout
  centered: {
    ...defaultFooterConfig,
    layout: {
      ...defaultFooterConfig.layout,
      logoPosition: 'center' as const,
      sectionsPosition: 'center' as const
    }
  } as FooterConfig,

  // Minimal layout
  minimal: {
    ...defaultFooterConfig,
    sections: [
      {
        title: 'Product',
        links: [
          { label: 'Features', href: '/features', type: 'link' as const },
          { label: 'Pricing', href: '/pricing', type: 'link' as const }
        ]
      },
      {
        title: 'Company',
        links: [
          { label: 'About', href: '/about', type: 'link' as const },
          { label: 'Contact', href: '/contact', type: 'link' as const }
        ]
      },
      {
        title: 'Legal',
        links: [
          { label: 'Privacy', href: '/privacy', type: 'link' as const },
          { label: 'Terms', href: '/terms', type: 'link' as const }
        ]
      }
    ],
    socialLinks: [
      { label: 'Twitter', href: 'https://twitter.com', type: 'social' as const, icon: 'twitter' },
      { label: 'GitHub', href: 'https://github.com', type: 'social' as const, icon: 'github' },
      { label: 'LinkedIn', href: 'https://linkedin.com', type: 'social' as const, icon: 'linkedin' }
    ],
    padding: {
      horizontal: 'px-4',
      vertical: 'py-8'
    },
    layout: {
      ...defaultFooterConfig.layout,
      spacing: 'tight' as const
    }
  } as FooterConfig,

  // Spacious layout
  spacious: {
    ...defaultFooterConfig,
    padding: {
      horizontal: 'px-12 lg:px-16',
      vertical: 'py-16'
    },
    layout: {
      ...defaultFooterConfig.layout,
      spacing: 'loose' as const
    }
  } as FooterConfig
};

// Easy customization function
export const createCustomFooter = (customizations: Partial<FooterConfig>): FooterConfig => {
  return {
    ...defaultFooterConfig,
    ...customizations,
    logo: {
      ...defaultFooterConfig.logo,
      ...customizations.logo
    },
    layout: {
      ...defaultFooterConfig.layout,
      ...customizations.layout
    },
    padding: {
      ...defaultFooterConfig.padding,
      ...customizations.padding
    }
  };
};
