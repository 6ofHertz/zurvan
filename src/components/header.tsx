'use client';

import Link from 'next/link';
import { ModeToggle } from './mode-toggle';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-zurvan-charcoal/80 backdrop-blur-md border-b border-zurvan-gold/20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-zurvan-gold to-zurvan-teal flex items-center justify-center">
              <span className="text-zurvan-charcoal font-bold text-lg">∞</span>
            </div>
            <div>
              <h1 className="text-xl font-headline text-zurvan-gold">
                ZURVAN
              </h1>
              <p className="text-xs text-zurvan-gold/60">
                Master Infinite Progress
              </p>
            </div>
          </Link>

          {/* Navigation & Actions */}
          <div className="flex items-center space-x-4">
            <ModeToggle />
            {/* Add search, user avatar, etc. later */}
          </div>
        </div>
      </div>
    </header>
  );
}
