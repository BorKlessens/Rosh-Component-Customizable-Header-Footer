export interface NavigationItem {
  label: string;
  href?: string;
  onClick?: () => void;
  type?: 'link' | 'dropdown' | 'button';
  children?: NavigationItem[];
}

export interface LogoConfig {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  href?: string;
}

export interface HeaderConfig {
  backgroundColor: string;
  textColor: string;
  logo: LogoConfig;
  navigation: NavigationItem[];
  rightNavigation?: NavigationItem[];
  layout: {
    logoPosition: 'left' | 'center' | 'right';
    navigationPosition: 'left' | 'center' | 'right' | 'both';
    spacing: 'tight' | 'normal' | 'loose';
  };
  padding: {
    horizontal: string;
    vertical: string;
  };
  borderRadius?: string;
  shadow?: boolean;
}

export interface FooterLink {
  label: string;
  href: string;
  type?: 'link' | 'social';
  icon?: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface FooterConfig {
  backgroundColor: string;
  textColor: string;
  logo: LogoConfig;
  sections: FooterSection[];
  socialLinks?: FooterLink[];
  copyright: {
    text: string;
    year?: number;
  };
  layout: {
    logoPosition: 'left' | 'center' | 'right';
    sectionsPosition: 'left' | 'center' | 'right' | 'both';
    spacing: 'tight' | 'normal' | 'loose';
  };
  padding: {
    horizontal: string;
    vertical: string;
  };
  borderRadius?: string;
  shadow?: boolean;
}
