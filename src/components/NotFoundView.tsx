import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from './SeoHead';

export function NotFoundView() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <SeoHead
        title="Page Not Found | Spiritual Meaning"
        description="This page could not be found. Return home or browse our free angel number guides, dream dictionary, and numerology calculators."
        path="/404/"
        noindex
      />
      <p className="font-editorial text-7xl text-[#8A651E] tabular-nums">404</p>
      <h1 className="mt-4 font-editorial text-4xl text-[#161B2E]">This Path Wasn&apos;t Found</h1>
      <p className="mt-3 text-base text-[#5E6C7A] max-w-md mx-auto">
        The article or calculator link may have moved. Choose a starting point below to continue
        exploring.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#161B2E] text-[#FAF7F2] text-sm font-semibold rounded-sm hover:bg-[#232B45]"
        >
          <span>Return Home</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/angel-numbers/"
          className="px-5 py-3 border border-[#C9BCA6] text-[#161B2E] text-sm font-medium rounded-sm hover:bg-[#F2ECE1]"
        >
          Angel Numbers
        </Link>
        <Link
          to="/dream-dictionary/"
          className="px-5 py-3 border border-[#C9BCA6] text-[#161B2E] text-sm font-medium rounded-sm hover:bg-[#F2ECE1]"
        >
          Dream Dictionary
        </Link>
      </div>
    </section>
  );
}
