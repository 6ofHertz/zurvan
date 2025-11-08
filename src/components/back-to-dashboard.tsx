'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Header } from './header';

export function BackToDashboard() {
  return (
    <>
      <Header />
      <div className="container mx-auto px-6 pt-6">
        <Link href="/" className="inline-flex items-center text-zurvan-gold/70 hover:text-zurvan-gold transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
      </div>
    </>
  );
}
