'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HeaderConfig, NavigationItem } from '@/types/header';

interface DraggableHeaderProps {
  config: HeaderConfig;
  className?: string;
  onSizeChange?: (sizes: ComponentSize) => void;
}

interface DragState {
  isDragging: boolean;
  draggedElement: string | null;
  startPosition: { x: number; y: number };
  currentPosition: { x: number; y: number };
}

interface ComponentSize {
  logo: { width: number; height: number };
  leftNav: { scale: number };
  rightNav: { scale: number };
}

const DraggableHeader: React.FC<DraggableHeaderProps> = ({ config, className = '', onSizeChange }) => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    draggedElement: null,
    startPosition: { x: 0, y: 0 },
    currentPosition: { x: 0, y: 0 }
  });
  const [layout, setLayout] = useState({
    logoPosition: { x: 50, y: 50 }, // Percentage positions
    leftNavPosition: { x: 20, y: 50 },
    rightNavPosition: { x: 80, y: 50 }
  });

  const [componentSize, setComponentSize] = useState<ComponentSize>({
    logo: { width: config.logo.width || 120, height: config.logo.height || 40 },
    leftNav: { scale: 1 },
    rightNav: { scale: 1 }
  });

  const headerRef = useRef<HTMLElement>(null);

  // Report size changes to parent component
  useEffect(() => {
    if (onSizeChange) {
      onSizeChange(componentSize);
    }
  }, [componentSize, onSizeChange]);

  const handleDropdownToggle = (itemLabel: string) => {
    setActiveDropdown(activeDropdown === itemLabel ? null : itemLabel);
  };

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
    } else if (element === 'leftNav' || element === 'rightNav') {
      setComponentSize(prev => ({
        ...prev,
        [element]: {
          scale: Math.max(0.5, Math.min(2, (prev[element as keyof ComponentSize] as { scale: number }).scale + delta))
        }
      }));
    }
  };

  const handleMouseDown = (e: React.MouseEvent, element: string) => {
    if (dragState.isDragging) return;
    
    // Prevent default to avoid text selection and other interactions
    e.preventDefault();
    
    const rect = headerRef.current?.getBoundingClientRect();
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

    const rect = headerRef.current?.getBoundingClientRect();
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

      const rect = headerRef.current?.getBoundingClientRect();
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

  const renderNavigationItem = (item: NavigationItem, index: number, isDraggable: boolean = false) => {
    const isDropdown = item.type === 'dropdown' && item.children;
    const isActive = activeDropdown === item.label;
    
    const baseClasses = `
      text-${config.textColor} 
      hover:text-opacity-80 
      transition-colors 
      duration-200 
      font-medium 
      ${isDraggable ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'}
      relative
    `;

    if (isDropdown) {
      return (
        <div key={index} className="relative">
          <button
            onClick={() => {
              if (!isDraggable) {
                handleDropdownToggle(item.label);
              }
            }}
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
          
          {isActive && !isDraggable && (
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
          href={isDraggable ? '#' : item.href}
          onClick={(e) => {
            if (isDraggable) {
              e.preventDefault();
            }
            if (item.onClick) {
              item.onClick();
            }
          }}
          className={baseClasses}
        >
          {item.label}
        </Link>
      );
    }

    return (
      <button
        key={index}
        onClick={() => {
          if (!isDraggable && item.onClick) {
            item.onClick();
          }
        }}
        className={baseClasses}
      >
        {item.label}
      </button>
    );
  };

  const getElementStyle = (element: string) => {
    const position = layout[element + 'Position' as keyof typeof layout] as { x: number; y: number };
    const isDragging = dragState.draggedElement === element;
    
    // Use current position during drag, layout position otherwise
    const currentX = isDragging ? dragState.currentPosition.x : position.x;
    const currentY = isDragging ? dragState.currentPosition.y : position.y;
    
    // Get size properties
    const size = componentSize[element as keyof ComponentSize];
    let transform = 'translate(-50%, -50%)';
    
    if (element === 'logo') {
      // Logo uses width/height, no scale transform needed
    } else if (element === 'leftNav' || element === 'rightNav') {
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
    <header 
      ref={headerRef}
      className={`
        w-full 
        ${config.padding.horizontal} 
        ${config.padding.vertical}
        bg-${config.backgroundColor}
        ${config.borderRadius || 'rounded-none'}
        ${config.shadow ? 'shadow-lg' : ''}
        relative
        min-h-[80px]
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

      {/* Left Navigation */}
      <div 
        style={getElementStyle('leftNav')}
        onMouseDown={(e) => handleMouseDown(e, 'leftNav')}
        onWheel={(e) => handleWheel(e, 'leftNav')}
        className="select-none p-2 cursor-grab active:cursor-grabbing hover:bg-black hover:bg-opacity-10 rounded-lg transition-colors"
        title="Sleep om linker navigatie te verplaatsen • Scroll om grootte aan te passen"
        data-draggable="true"
      >
        <nav className="flex items-center space-x-8 pointer-events-none">
          {config.navigation.map((item, index) => renderNavigationItem(item, index, true))}
        </nav>
      </div>

      {/* Right Navigation */}
      {config.rightNavigation && (
        <div 
          style={getElementStyle('rightNav')}
          onMouseDown={(e) => handleMouseDown(e, 'rightNav')}
          onWheel={(e) => handleWheel(e, 'rightNav')}
          className="select-none p-2 cursor-grab active:cursor-grabbing hover:bg-black hover:bg-opacity-10 rounded-lg transition-colors"
          title="Sleep om rechter navigatie te verplaatsen • Scroll om grootte aan te passen"
          data-draggable="true"
        >
          <nav className="flex items-center space-x-8 pointer-events-none">
            {config.rightNavigation.map((item, index) => renderNavigationItem(item, index, true))}
          </nav>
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
    </header>
  );
};

export default DraggableHeader;
