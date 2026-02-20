"use client";

import React, { useState, useEffect } from "react";

interface StoryElement {
  type: string;
  text?: string;
  styles?: Record<string, any>;
  elements?: StoryElement[];
}

interface StoryLayer {
  type: string;
  annotation?: string;
  styles?: Record<string, any>;
  elements?: StoryElement[];
}

interface StoryPage {
  annotation?: string;
  autoAdvanceAfter?: number;
  layers: StoryLayer[];
}

interface StoryMeta {
  datePublished?: string;
  dateModified?: string;
  author?: string;
  publisher?: {
    name: string;
    logo?: {
      url: string;
      width: number;
      height: number;
    };
  };
  description?: string;
}

interface StoryJSON {
  version: number;
  title: string;
  canonicalUrl?: string;
  meta?: StoryMeta;
  pages: StoryPage[];
  defaultStyles?: Record<string, Record<string, any>>;
}

interface StoryViewerProps {
  storyJson: StoryJSON;
  onClose?: () => void;
}

export function StoryViewer({ storyJson, onClose }: StoryViewerProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentPage = storyJson.pages[currentPageIndex];
  const totalPages = storyJson.pages.length;

  // Auto-advance logic
  useEffect(() => {
    if (isPaused) return;

    const autoAdvanceTime = currentPage.autoAdvanceAfter || 5;
    const timer = setTimeout(() => {
      handleNext();
    }, autoAdvanceTime * 1000);

    return () => clearTimeout(timer);
  }, [currentPageIndex, isPaused, currentPage]);

  const handleNext = () => {
    if (currentPageIndex < totalPages - 1) {
      setCurrentPageIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(prev => prev - 1);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "Escape" && onClose) {
      onClose();
    }
  };

  // Convert story-json styles to React inline styles
  const convertStyles = (styles: Record<string, any> = {}): React.CSSProperties => {
    const converted: React.CSSProperties = {};

    Object.entries(styles).forEach(([key, value]) => {
      switch (key) {
        case "backgroundColor":
        case "color":
          converted[key as keyof React.CSSProperties] = value;
          break;
        case "fontSize":
        case "padding":
        case "paddingTop":
        case "paddingBottom":
        case "paddingLeft":
        case "paddingRight":
        case "margin":
        case "marginTop":
        case "marginBottom":
        case "marginLeft":
        case "marginRight":
        case "width":
        case "height":
          converted[key as keyof React.CSSProperties] = typeof value === 'number' ? `${value}px` : value;
          break;
        case "flexDirection":
        case "justifyContent":
        case "alignItems":
        case "textAlign":
        case "fontFamily":
        case "fontWeight":
        case "fontStyle":
        case "display":
          converted[key as keyof React.CSSProperties] = value as any;
          break;
        case "backgroundLinearGradient":
          if (value.stops && value.direction) {
            const gradient = value.stops
              .map((stop: any) => {
                const color = stop.color;
                const distance = stop.distance !== undefined
                  ? typeof stop.distance === 'string' ? stop.distance : `${stop.distance}px`
                  : '';
                return distance ? `${color} ${distance}` : color;
              })
              .join(', ');
            converted.background = `linear-gradient(${value.direction}, ${gradient})`;
          }
          break;
        case "textShadow":
          if (Array.isArray(value)) {
            converted.textShadow = value
              .map(shadow => `${shadow.offset.x}px ${shadow.offset.y}px ${shadow.blurRadius || 0}px ${shadow.color}`)
              .join(', ');
          }
          break;
      }
    });

    return converted;
  };

  const renderElement = (element: StoryElement, index: number): React.ReactNode => {
    const styles = convertStyles(element.styles);
    const mergedStyles = {
      ...styles,
      position: 'relative' as const,
    };

    switch (element.type) {
      case "heading":
      case "heading1":
        return (
          <h1 key={index} style={mergedStyles}>
            {element.text}
          </h1>
        );
      case "heading2":
        return (
          <h2 key={index} style={mergedStyles}>
            {element.text}
          </h2>
        );
      case "heading3":
        return (
          <h3 key={index} style={mergedStyles}>
            {element.text}
          </h3>
        );
      case "paragraph":
        return (
          <p key={index} style={mergedStyles}>
            {element.text}
          </p>
        );
      case "container":
        return (
          <div key={index} style={{ ...mergedStyles, display: 'flex' }}>
            {element.elements?.map((el, i) => renderElement(el, i))}
          </div>
        );
      default:
        return null;
    }
  };

  const renderLayer = (layer: StoryLayer, index: number): React.ReactNode => {
    const styles = convertStyles(layer.styles);
    const isBackground = index === 0;

    const layerStyles: React.CSSProperties = {
      ...styles,
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      zIndex: isBackground ? 0 : index,
    };

    return (
      <div key={index} style={layerStyles}>
        {layer.elements?.map((el, i) => renderElement(el, i))}
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black"
      onKeyDown={handleKeyPress}
      tabIndex={0}
      style={{ outline: 'none' }}
    >
      {/* Story Content */}
      <div className="relative w-full h-full">
        {currentPage.layers.map((layer, index) => renderLayer(layer, index))}
      </div>

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-black/80 to-transparent">
        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/20 rounded-full mb-4">
          <div
            className="h-full bg-brand-blue rounded-full transition-all duration-300"
            style={{ width: `${((currentPageIndex + 1) / totalPages) * 100}%` }}
          />
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrev}
              disabled={currentPageIndex === 0}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-white transition-all"
            >
              ← Previous
            </button>
            <button
              onClick={handleNext}
              disabled={currentPageIndex === totalPages - 1}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg text-white transition-all"
            >
              Next →
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-white/70 text-sm">
              {currentPageIndex + 1} / {totalPages}
            </span>
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-all"
            >
              {isPaused ? "▶ Play" : "⏸ Pause"}
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="px-4 py-2 bg-red-500/80 hover:bg-red-500 rounded-lg text-white transition-all"
              >
                ✕ Close
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Story Info Overlay (top) */}
      <div className="absolute top-0 left-0 right-0 z-50 p-4 bg-gradient-to-b from-black/80 to-transparent">
        <h1 className="text-white text-xl font-bold">{storyJson.title}</h1>
        {storyJson.meta?.description && (
          <p className="text-white/70 text-sm">{storyJson.meta.description}</p>
        )}
      </div>
    </div>
  );
}
