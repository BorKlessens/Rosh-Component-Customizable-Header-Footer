import { HeaderConfig } from '@/types/header';

// Default LEGION header configuration based on the provided image
export const defaultHeaderConfig: HeaderConfig = {
  backgroundColor: 'blue-600', // Blue background
  textColor: 'white',
  logo: {
    src: '/logoheader.png',
    alt: 'LEGION Logo',
    width: 120,
    height: 40,
    href: '/' // Link to home page
  },
  navigation: [
    {
      label: 'Bracket',
      href: '/bracket',
      type: 'link' as const
    },
    {
      label: 'Clips',
      href: '/clips',
      type: 'link' as const
    },
    {
      label: 'Predictions',
      href: '/predictions',
      type: 'link' as const
    },
    {
      label: 'ENv',
      type: 'dropdown' as const,
      children: [
        {
          label: 'English',
          href: '/en',
          type: 'link' as const
        },
        {
          label: 'Nederlands',
          href: '/nl',
          type: 'link' as const
        },
        {
          label: 'Français',
          href: '/fr',
          type: 'link' as const
        }
      ]
    }
  ],
  layout: {
    logoPosition: 'left' as const,
    navigationPosition: 'right' as const,
    spacing: 'normal' as const
  },
  padding: {
    horizontal: 'px-6 lg:px-8',
    vertical: 'py-4'
  },
  borderRadius: 'rounded-none',
  shadow: false
};

// Alternative configurations for different styles
export const alternativeConfigs = {
  // Centered logo with navigation on both sides
  centered: {
    ...defaultHeaderConfig,
    navigation: [
      {
        label: 'Bracket',
        href: '/bracket',
        type: 'link' as const
      },
      {
        label: 'Clips',
        href: '/clips',
        type: 'link' as const
      },
      {
        label: 'Predictions',
        href: '/predictions',
        type: 'link' as const
      }
    ],
    rightNavigation: [
      {
        label: 'ENv',
        type: 'dropdown' as const,
        children: [
          {
            label: 'English',
            href: '/en',
            type: 'link' as const
          },
          {
            label: 'Nederlands',
            href: '/nl',
            type: 'link' as const
          },
          {
            label: 'Français',
            href: '/fr',
            type: 'link' as const
          }
        ]
      }
    ],
    layout: {
      ...defaultHeaderConfig.layout,
      logoPosition: 'center' as const,
      navigationPosition: 'both' as const,
      spacing: 'normal' as const
    }
  } as HeaderConfig,


  // Minimal spacing
  minimal: {
    ...defaultHeaderConfig,
    padding: {
      horizontal: 'px-4',
      vertical: 'py-2'
    },
    layout: {
      ...defaultHeaderConfig.layout,
      spacing: 'tight' as const
    }
  } as HeaderConfig,

  // Wide spacing
  spacious: {
    ...defaultHeaderConfig,
    padding: {
      horizontal: 'px-12 lg:px-16',
      vertical: 'py-6'
    },
    layout: {
      ...defaultHeaderConfig.layout,
      spacing: 'loose' as const
    }
  } as HeaderConfig
};

// Easy customization function
export const createCustomHeader = (customizations: Partial<HeaderConfig>): HeaderConfig => {
  return {
    ...defaultHeaderConfig,
    ...customizations,
    logo: {
      ...defaultHeaderConfig.logo,
      ...customizations.logo
    },
    layout: {
      ...defaultHeaderConfig.layout,
      ...customizations.layout
    },
    padding: {
      ...defaultHeaderConfig.padding,
      ...customizations.padding
    }
  };
};
