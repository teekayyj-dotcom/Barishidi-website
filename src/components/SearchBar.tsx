'use client';

import React, { useRef, useEffect, useState } from 'react';
import { SearchIcon, XIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { useSearch } from '@/hooks/useSearch';
import { getFeaturedProducts, getTopCategories } from '@/lib/api';
import { Product } from '@/components/product/ProductCard';
import Image from 'next/image';
import Link from 'next/link';

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
  isTransparent?: boolean;
  initialFeaturedProducts?: Product[];
  initialTopCategories?: {label: string, href: string}[];
}

export function SearchBar({ isOpen, onClose, initialFeaturedProducts = [], initialTopCategories = [] }: SearchBarProps) {
  const router = useRouter();
  const { query, setQuery, results, isLoading, isOpen: isResultsOpen, setIsOpen: setIsResultsOpen, clearSearch } = useSearch();
  const [activeIndex, setActiveIndex] = useState(-1);
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>(initialFeaturedProducts);
  const [suggestions, setSuggestions] = useState<{label: string, href: string}[]>(initialTopCategories);
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialFeaturedProducts.length > 0) setFeaturedProducts(initialFeaturedProducts);
    if (initialTopCategories.length > 0) setSuggestions(initialTopCategories);
  }, [initialFeaturedProducts, initialTopCategories]);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!shouldRender) return;

    if (isOpen) {
      // Animate in
      gsap.fromTo(overlayRef.current, 
        { autoAlpha: 0 }, 
        { autoAlpha: 1, duration: 0.4, ease: 'power3.out' }
      );
      gsap.fromTo(drawerRef.current, 
        { x: '100%' }, 
        { x: '0%', duration: 0.5, ease: 'power3.out', onComplete: () => inputRef.current?.focus() }
      );
      setActiveIndex(-1);
    } else {
      // Animate out
      gsap.to(overlayRef.current, {
        autoAlpha: 0, duration: 0.4, ease: 'power2.inOut'
      });
      gsap.to(drawerRef.current, {
        x: '100%', duration: 0.4, ease: 'power2.inOut', onComplete: () => {
          clearSearch();
          setShouldRender(false);
        }
      });
      setActiveIndex(-1);
    }
  }, [isOpen, shouldRender, clearSearch]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isResultsOpen || results.length === 0) return;
    
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && activeIndex < results.length) {
        onClose();
        router.push(results[activeIndex].href);
      } else {
        handleSubmit(e);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      // For MVP, focus on dropdown results or navigate to search page
    }
  };

  if (!shouldRender) return null;

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] flex justify-end">
      {/* Overlay */}
      <div 
        ref={overlayRef} 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm opacity-0 invisible" 
        onClick={onClose} 
      />
      
      {/* Drawer */}
      <div 
        ref={drawerRef} 
        className="relative h-[100vh] w-full sm:w-[480px] bg-background shadow-2xl flex flex-col transform translate-x-full overflow-hidden"
      >
        <div className="flex justify-end p-6">
          <button onClick={onClose} className="p-2 hover:opacity-60 transition-opacity">
            <XIcon className="w-5 h-5 font-light text-slate-800" strokeWidth={1.5} />
          </button>
        </div>
        
        <div className="px-10 pb-10 flex-1 overflow-y-auto custom-scrollbar">
          <form onSubmit={handleSubmit} className="relative w-full mb-12">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value.trim()) setIsResultsOpen(true);
                else setIsResultsOpen(false);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Enter Keyword or Item No."
              className="w-full h-12 text-[19px] font-serif tracking-wide text-slate-900 bg-transparent border-b border-slate-900 outline-none placeholder:text-slate-500 pb-2 pr-10"
            />
            <button type="submit" className="absolute right-0 bottom-3 text-slate-900 hover:opacity-70 transition-opacity">
              {isLoading ? (
                <div className="animate-spin rounded-full h-[18px] w-[18px] border-b-2 border-slate-900"></div>
              ) : (
                <SearchIcon className="w-[18px] h-[18px]" strokeWidth={1.5} />
              )}
            </button>
          </form>

          <div className={`transition-opacity duration-300 ${isLoading ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
            {isResultsOpen && query.trim() !== '' && (results.length > 0 || !isLoading) ? (
              // Search Results View
              <div className="flex flex-col animate-in fade-in duration-500">
                {results.length > 0 ? (
                <ul className="flex flex-col gap-6">
                  {results.map((product, index) => (
                    <li key={product.id}>
                      <Link 
                        href={product.href} 
                        onClick={onClose} 
                        className={`flex gap-5 group p-2 -mx-2 rounded-lg transition-colors ${index === activeIndex ? 'bg-slate-100' : 'hover:bg-slate-50'}`}
                        onMouseEnter={() => setActiveIndex(index)}
                      >
                        <div className="w-[72px] h-[90px] bg-[#EAE8E4] relative overflow-hidden flex-shrink-0">
                          <Image 
                            src={product.image} 
                            alt={product.name} 
                            fill 
                            className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-700" 
                          />
                        </div>
                        <div className="flex flex-col justify-center">
                          <span className="font-serif text-[19px] text-slate-900 leading-snug">{product.name}</span>
                          <span className="text-slate-500 text-[17px] mt-1">{product.material}</span>
                          <span className="text-[14px] font-medium mt-2 text-slate-900">{product.price}</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="font-serif text-slate-500 text-center py-10">No results found for "{query}".</p>
              )}
            </div>
          ) : (
            // Default View
            <div className="flex flex-col animate-in fade-in duration-500">
              <h3 className="font-serif text-slate-500 text-[20px] mb-5 tracking-wide">Suggestions</h3>
              <ul className="flex flex-col gap-4 mb-14">
                {suggestions.map(sug => (
                  <li key={sug.label}>
                    <Link href={sug.href} onClick={onClose} className="font-serif text-slate-900 text-[19px] hover:text-slate-500 transition-colors">
                      {sug.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 className="font-serif text-slate-900 text-[20px] mb-5 tracking-wide">You May Also Like</h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-8">
                {featuredProducts.map((product) => (
                  <Link key={product.id} href={product.href} onClick={onClose} className="flex flex-col group cursor-pointer">
                    <div className="bg-[#EBEBEB] relative aspect-[4/5] overflow-hidden mb-4 flex items-center justify-center">
                      <Image 
                        src={product.image} 
                        alt={product.name}
                        fill
                        className="object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-700" 
                      />
                    </div>
                    <span className="font-serif text-[18px] font-medium text-slate-900 leading-snug line-clamp-2">{product.name}</span>
                    <span className="text-slate-500 text-[17px] mt-1 line-clamp-1">{product.material}</span>
                    <span className="text-[13px] font-medium mt-2 text-slate-900" dangerouslySetInnerHTML={{ __html: product.price }}></span>
                  </Link>
                ))}
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
