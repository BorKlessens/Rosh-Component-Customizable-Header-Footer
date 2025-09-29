'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FooterConfig, FooterLink } from '@/types/header';

interface DraggableFooterProps {
  config: FooterConfig;
  className?: string;
  onSizeChange?: (sizes: FooterComponentSize) => void;
}

interface DragState {
  isDragging: boolean;
  draggedElement: string | null;
  startPosition: { x: number; y: number };
  currentPosition: { x: number; y: number };
}

interface FooterComponentSize {
  logo: { width: number; height: number };
  sections: { scale: number };
  social: { scale: number };
}

const DraggableFooter: React.FC<DraggableFooterProps> = ({ config, className = '', onSizeChange }) => {
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    draggedElement: null,
    startPosition: { x: 0, y: 0 },
    currentPosition: { x: 0, y: 0 }
  });
  const [layout, setLayout] = useState({
    logoPosition: { x: 20, y: 50 }, // Percentage positions - logo links, gecentreerd verticaal
    sectionsPosition: { x: 70, y: 50 }, // sections rechts, gecentreerd verticaal
    socialPosition: { x: 50, y: 75 }
  });

  const [componentSize, setComponentSize] = useState<FooterComponentSize>({
    logo: { width: config.logo.width || 120, height: config.logo.height || 40 },
    sections: { scale: 1 },
    social: { scale: 1 }
  });

  const footerRef = useRef<HTMLElement>(null);

  // Report size changes to parent component
  useEffect(() => {
    if (onSizeChange) {
      onSizeChange(componentSize);
    }
  }, [componentSize, onSizeChange]);

  const handleWheel = (e: React.WheelEvent, element: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Allow wheel scaling even when dragging
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    
    if (element === 'logo') {
      setComponentSize(prev => ({
        ...prev,
        logo: {
          width: Math.max(60, Math.min(300, prev.logo.width + delta * 10)),
          height: Math.max(20, Math.min(100, prev.logo.height + delta * 3))
        }
      }));
    } else if (element === 'sections' || element === 'social') {
      setComponentSize(prev => ({
        ...prev,
        [element]: {
          scale: Math.max(0.5, Math.min(2, (prev[element as keyof FooterComponentSize] as { scale: number }).scale + delta))
        }
      }));
    }
  };

  const handleMouseDown = (e: React.MouseEvent, element: string) => {
    if (dragState.isDragging) return;
    
    // Prevent default to avoid text selection and other interactions
    e.preventDefault();
    
    const rect = footerRef.current?.getBoundingClientRect();
    if (!rect) return;

    setDragState({
      isDragging: true,
      draggedElement: element,
      startPosition: {
        x: (e.clientX - rect.left) / rect.width * 100,
        y: (e.clientY - rect.top) / rect.height * 100
      },
      currentPosition: {
        x: (e.clientX - rect.left) / rect.width * 100,
        y: (e.clientY - rect.top) / rect.height * 100
      }
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragState.isDragging || !dragState.draggedElement) return;

    const rect = footerRef.current?.getBoundingClientRect();
    if (!rect) return;

    const newPosition = {
      x: Math.max(0, Math.min(100, (e.clientX - rect.left) / rect.width * 100)),
      y: Math.max(0, Math.min(100, (e.clientY - rect.top) / rect.height * 100))
    };

    setDragState(prev => ({
      ...prev,
      currentPosition: newPosition
    }));
  };

  const handleMouseUp = () => {
    if (!dragState.isDragging || !dragState.draggedElement) return;

    // Update layout based on dragged element
    setLayout(prev => ({
      ...prev,
      [dragState.draggedElement + 'Position']: dragState.currentPosition
    }));

    setDragState({
      isDragging: false,
      draggedElement: null,
      startPosition: { x: 0, y: 0 },
      currentPosition: { x: 0, y: 0 }
    });
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!dragState.isDragging || !dragState.draggedElement) return;

      const rect = footerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const newPosition = {
        x: Math.max(0, Math.min(100, (e.clientX - rect.left) / rect.width * 100)),
        y: Math.max(0, Math.min(100, (e.clientY - rect.top) / rect.height * 100))
      };

      setDragState(prev => ({
        ...prev,
        currentPosition: newPosition
      }));
    };

    const handleGlobalMouseUp = () => {
      if (!dragState.isDragging || !dragState.draggedElement) return;

      setLayout(prev => ({
        ...prev,
        [dragState.draggedElement + 'Position']: dragState.currentPosition
      }));

      setDragState({
        isDragging: false,
        draggedElement: null,
        startPosition: { x: 0, y: 0 },
        currentPosition: { x: 0, y: 0 }
      });
    };

    const handleGlobalWheel = (e: WheelEvent) => {
      if (!dragState.isDragging) return;
      
      // Only prevent page scrolling if the wheel event is not on our draggable elements
      const target = e.target as Element;
      const isOnDraggableElement = target.closest('[data-draggable="true"]');
      
      if (!isOnDraggableElement) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    if (dragState.isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove, { passive: true });
      document.addEventListener('mouseup', handleGlobalMouseUp);
      document.addEventListener('wheel', handleGlobalWheel, { passive: false });
      
      // Disable body scroll
      document.body.style.overflow = 'hidden';
    } else {
      // Re-enable body scroll
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
      document.removeEventListener('wheel', handleGlobalWheel);
      document.body.style.overflow = 'unset';
    };
  }, [dragState.isDragging, dragState.draggedElement]);

  const renderSocialIcon = (iconName: string) => {
    const iconClass = "w-5 h-5";
    
    switch (iconName) {
      case 'twitter':
        return (
          <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
          </svg>
        );
      case 'linkedin':
        return (
          <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        );
      case 'github':
        return (
          <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        );
      case 'discord':
        return (
          <svg className={iconClass} fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9554 2.4189-2.1568 2.4189Z"/>
          </svg>
        );
      default:
        return null;
    }
  };

  const renderFooterLink = (link: FooterLink) => {
    if (link.type === 'social') {
      return (
        <Link
          key={link.label}
          href={link.href}
          className="text-gray-400 hover:text-white transition-colors duration-200"
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.icon && renderSocialIcon(link.icon)}
          <span className="sr-only">{link.label}</span>
        </Link>
      );
    }

    return (
      <Link
        key={link.label}
        href={link.href}
        className="text-gray-400 hover:text-white transition-colors duration-200"
      >
        {link.label}
      </Link>
    );
  };

  const getElementStyle = (element: string) => {
    const position = layout[element + 'Position' as keyof typeof layout] as { x: number; y: number };
    const isDragging = dragState.draggedElement === element;
    
    // Use current position during drag, layout position otherwise
    const currentX = isDragging ? dragState.currentPosition.x : position.x;
    const currentY = isDragging ? dragState.currentPosition.y : position.y;
    
    // Get size properties
    const size = componentSize[element as keyof FooterComponentSize];
    let transform = 'translate(-50%, -50%)';
    
    if (element === 'logo') {
      // Logo uses width/height, no scale transform needed
    } else if (element === 'sections' || element === 'social') {
      transform = `translate(-50%, -50%) scale(${(size as { scale: number }).scale})`;
    }
    
    return {
      position: 'absolute' as const,
      left: `${currentX}%`,
      top: `${currentY}%`,
      transform,
      cursor: isDragging ? 'grabbing' : 'grab',
      opacity: isDragging ? 0.8 : 1,
      zIndex: isDragging ? 1000 : 1,
      transition: isDragging ? 'none' : 'all 0.2s ease'
    };
  };

  return (
    <footer 
      ref={footerRef}
      className={`
        w-full 
        ${config.padding.horizontal} 
        ${config.padding.vertical}
        bg-${config.backgroundColor}
        ${config.borderRadius || 'rounded-none'}
        ${config.shadow ? 'shadow-lg' : ''}
        relative
        min-h-[250px]
        ${className}
      `}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {/* Logo */}
      <div 
        style={getElementStyle('logo')}
        onMouseDown={(e) => handleMouseDown(e, 'logo')}
        onWheel={(e) => handleWheel(e, 'logo')}
        className="select-none p-2 cursor-grab active:cursor-grabbing hover:bg-black hover:bg-opacity-10 rounded-lg transition-colors"
        title="Sleep om logo te verplaatsen • Scroll om grootte aan te passen"
        data-draggable="true"
      >
        {config.logo.href ? (
          <Link href={config.logo.href} className="pointer-events-none">
            <Image
              src={config.logo.src}
              alt={config.logo.alt}
              width={componentSize.logo.width}
              height={componentSize.logo.height}
              className="h-auto"
              priority
              draggable={false}
            />
          </Link>
        ) : (
          <Image
            src={config.logo.src}
            alt={config.logo.alt}
            width={componentSize.logo.width}
            height={componentSize.logo.height}
            className="h-auto"
            priority
            draggable={false}
          />
        )}
      </div>

      {/* Footer Sections */}
      <div 
        style={getElementStyle('sections')}
        onMouseDown={(e) => handleMouseDown(e, 'sections')}
        onWheel={(e) => handleWheel(e, 'sections')}
        className="select-none p-2 cursor-grab active:cursor-grabbing hover:bg-black hover:bg-opacity-10 rounded-lg transition-colors"
        title="Sleep om secties te verplaatsen • Scroll om grootte aan te passen"
        data-draggable="true"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pointer-events-none">
          {config.sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="text-center">
              <h3 className="text-white font-semibold mb-3">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {renderFooterLink(link)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Social Links */}
      {config.socialLinks && (
        <div 
          style={getElementStyle('social')}
          onMouseDown={(e) => handleMouseDown(e, 'social')}
          onWheel={(e) => handleWheel(e, 'social')}
          className="select-none p-2 cursor-grab active:cursor-grabbing hover:bg-black hover:bg-opacity-10 rounded-lg transition-colors"
          title="Sleep om social links te verplaatsen • Scroll om grootte aan te passen"
          data-draggable="true"
        >
          <div className="flex space-x-4 pointer-events-none">
            {config.socialLinks.map((socialLink, index) => (
              <div key={index}>
                {renderFooterLink(socialLink)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Drop indicator during drag */}
      {dragState.isDragging && (
        <div 
          className="absolute border-2 border-dashed border-white border-opacity-50 rounded-lg pointer-events-none"
          style={{
            left: `${Math.max(0, Math.min(100, dragState.currentPosition.x))}%`,
            top: `${Math.max(0, Math.min(100, dragState.currentPosition.y))}%`,
            transform: 'translate(-50%, -50%)',
            width: '120px',
            height: '40px',
            zIndex: 999
          }}
        >
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-white bg-black bg-opacity-50 px-2 py-1 rounded whitespace-nowrap">
            Drop hier
          </div>
        </div>
      )}
    </footer>
  );
};

export default DraggableFooter;
