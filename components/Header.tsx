'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HeaderConfig, NavigationItem } from '@/types/header';

interface HeaderProps {
  config: HeaderConfig;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ config, className = '' }) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleDropdownToggle = (itemLabel: string) => {
    setActiveDropdown(activeDropdown === itemLabel ? null : itemLabel);
  };

  const getLayoutClasses = () => {
    const { logoPosition, navigationPosition, spacing } = config.layout;
    
    let containerClass = 'flex items-center justify-between w-full relative';
    let logoClass = 'flex-shrink-0';
    let leftNavClass = 'flex items-center space-x-8';
    let rightNavClass = 'flex items-center space-x-8';
    
    // Logo positioning
    if (logoPosition === 'center') {
      if (navigationPosition === 'both') {
        // Three-column layout: left nav, centered logo, right nav
        containerClass = 'grid grid-cols-3 items-center w-full relative';
        logoClass = 'col-start-2 justify-self-center flex-shrink-0';
        leftNavClass = 'col-start-1 justify-self-start flex items-center space-x-8';
        rightNavClass = 'col-start-3 justify-self-end flex items-center space-x-8';
      } else {
        containerClass = 'flex items-center justify-center w-full relative';
        logoClass = 'absolute left-1/2 transform -translate-x-1/2 flex-shrink-0';
        leftNavClass = 'flex items-center space-x-8';
        rightNavClass = 'flex items-center space-x-8';
      }
    } else if (logoPosition === 'right') {
      containerClass = 'flex items-center justify-end w-full';
      logoClass = 'order-last flex-shrink-0';
    }
    
    // Navigation positioning for non-centered layouts
    if (logoPosition !== 'center' || navigationPosition !== 'both') {
      if (navigationPosition === 'center' && logoPosition !== 'center') {
        leftNavClass = 'flex items-center space-x-8 mx-auto';
      } else if (navigationPosition === 'right') {
        leftNavClass = 'flex items-center space-x-8 ml-auto';
      }
    }
    
    // Spacing
    const spacingClasses = {
      tight: 'gap-4',
      normal: 'gap-6',
      loose: 'gap-8'
    };
    
    return { containerClass, logoClass, leftNavClass, rightNavClass, spacing: spacingClasses[spacing] };
  };

  const renderNavigationItem = (item: NavigationItem, index: number) => {
    const isDropdown = item.type === 'dropdown' && item.children;
    const isActive = activeDropdown === item.label;
    
    const baseClasses = `
      text-${config.textColor} 
      hover:text-opacity-80 
      transition-colors 
      duration-200 
      font-medium 
      cursor-pointer
      relative
    `;

    if (isDropdown) {
      return (
        <div key={index} className="relative">
          <button
            onClick={() => handleDropdownToggle(item.label)}
            className={`${baseClasses} flex items-center space-x-1`}
          >
            <span>{item.label}</span>
            <svg
              className={`w-4 h-4 transition-transform ${isActive ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {isActive && (
            <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              {item.children?.map((child, childIndex) => (
                <Link
                  key={childIndex}
                  href={child.href || '#'}
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                  onClick={child.onClick}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (item.href) {
      return (
        <Link
          key={index}
          href={item.href}
          className={baseClasses}
          onClick={item.onClick}
        >
          {item.label}
        </Link>
      );
    }

    return (
      <button
        key={index}
        onClick={item.onClick}
        className={baseClasses}
      >
        {item.label}
      </button>
    );
  };

  const { containerClass, logoClass, leftNavClass, rightNavClass, spacing } = getLayoutClasses();

  return (
    <header 
      className={`
        w-full 
        ${config.padding.horizontal} 
        ${config.padding.vertical}
        bg-${config.backgroundColor}
        ${config.borderRadius || 'rounded-none'}
        ${config.shadow ? 'shadow-lg' : ''}
        ${className}
      `}
    >
      <div className={`${containerClass} ${spacing} max-w-7xl mx-auto`}>
        {/* Logo */}
        <div className={logoClass}>
          {config.logo.href ? (
            <Link href={config.logo.href}>
              <Image
                src={config.logo.src}
                alt={config.logo.alt}
                width={config.logo.width || 120}
                height={config.logo.height || 40}
                className="h-auto"
                priority
              />
            </Link>
          ) : (
            <Image
              src={config.logo.src}
              alt={config.logo.alt}
              width={config.logo.width || 120}
              height={config.logo.height || 40}
              className="h-auto"
              priority
            />
          )}
        </div>

        {/* Left Navigation */}
        <nav className={leftNavClass}>
          {config.navigation.map((item, index) => renderNavigationItem(item, index))}
        </nav>

        {/* Right Navigation (only when both sides are used) */}
        {config.rightNavigation && config.layout.navigationPosition === 'both' && (
          <nav className={rightNavClass}>
            {config.rightNavigation.map((item, index) => renderNavigationItem(item, index))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
