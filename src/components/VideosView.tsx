import { useState } from 'react';
import { Play, ArrowUpRight, X } from 'lucide-react';
import { VIDEOS, CHANNEL_URL, type VideoTopic, type VideoEntry } from '../data/videos';
import { SeoHead } from './SeoHead';
import { Breadcrumbs } from './Breadcrumbs';

const TOPICS: ('All' | VideoTopic)[] = [
  'All',
  'Dream Meanings',
  'Angel Numbers',
  'Spiritual Awakening',
];

export function VideosView() {
  const [topic, setTopic] = useState<'All' | VideoTopic>('All');
  const [activeVideo, setActiveVideo] = useState<VideoEntry | null>(null);

  const filtered = topic === 'All' ? VIDEOS : VIDEOS.filter((v) => v.topic === topic);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SeoHead
        title="YouTube Video Library (@spiritualmeaning1111) | Spiritual Meaning"
        description="Watch weekly calm explorations of dream meanings, angel numbers, and grounded alignment from Spiritual Meaning on YouTube."
        path="/videos/"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Videos', path: '/videos/' },
        ]}
      />
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Videos' }]} />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DFD5C3]">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8A651E] mb-3">
            YouTube · @spiritualmeaning1111
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-normal text-[#161B2E] leading-[1.08]">
            Video Library
          </h1>
          <p className="mt-4 text-base text-[#5E6C7A] leading-relaxed">
            Weekly essays unpacking dream symbolism, repeating angel numbers, and practical
            self-reflection. Paste published video IDs into <code className="text-[#161B2E]">src/data/videos.ts</code> to embed inline.
          </p>
        </div>

        <a
          href={CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#161B2E] text-[#FAF7F2] hover:bg-[#232B45] rounded-sm transition-colors whitespace-nowrap shrink-0"
        >
          <span>Subscribe on YouTube</span>
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2">
        {TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            className={`px-4 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              topic === t
                ? 'bg-[#161B2E] border-[#161B2E] text-[#FAF7F2]'
                : 'bg-[#FAF7F2] border-[#DFD5C3] text-[#2A2F3D] hover:border-[#8A651E]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((video) => (
          <button
            key={video.id}
            type="button"
            onClick={() => setActiveVideo(video)}
            className="group text-left bg-[#FAF7F2] border border-[#DFD5C3] hover:border-[#B88E3A] rounded-sm overflow-hidden flex flex-col transition-colors cursor-pointer"
          >
            <div className="relative aspect-video w-full bg-[#111625] text-[#FAF7F2] celestial-grid-bg flex flex-col items-center justify-center border-b border-[#D4B26A]/25">
              <span className="font-editorial text-5xl text-[#D4B26A]/90 tabular-nums select-none">
                {video.motif}
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#C9CDD6] group-hover:text-[#D4B26A] transition-colors">
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{video.youtubeId ? 'Play Episode' : 'Open on YouTube'}</span>
              </span>
              <span className="absolute bottom-3 right-3 text-[11px] text-[#C9CDD6] tabular-nums">
                {video.duration}
              </span>
            </div>
            <div className="p-6">
              <p className="text-xs text-[#8A651E] mb-2">{video.topic}</p>
              <h2 className="font-editorial text-2xl font-medium text-[#161B2E] leading-snug">
                {video.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5E6C7A]">{video.summary}</p>
            </div>
          </button>
        ))}
      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111625]/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-3xl bg-[#111625] text-[#FAF7F2] border border-[#D4B26A]/35 rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#FAF7F2]/12">
              <p className="text-xs text-[#D4B26A] tracking-[0.16em] uppercase">
                {activeVideo.topic} · {activeVideo.duration}
              </p>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video preview"
                className="p-1.5 text-[#C9CDD6] hover:text-[#FAF7F2] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeVideo.youtubeId ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  title={activeVideo.title}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            ) : (
              <div className="aspect-video w-full celestial-grid-bg flex flex-col items-center justify-center p-8 text-center">
                <span className="font-editorial text-6xl text-[#D4B26A] tabular-nums">
                  {activeVideo.motif}
                </span>
                <p className="mt-4 text-sm text-[#D6DAE2] max-w-md leading-relaxed">
                  Watch weekly videos directly on YouTube—or add this episode&apos;s ID inside{' '}
                  <code className="text-[#D4B26A]">src/data/videos.ts</code> to play it here.
                </p>
                <a
                  href={activeVideo.youtubeUrl || CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4B26A] hover:bg-[#E2C27E] text-[#111625] text-sm font-semibold rounded-sm transition-colors"
                >
                  <span>Open @spiritualmeaning1111</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
            <div className="p-6">
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#FAF7F2]">{activeVideo.title}</h3>
              <p className="mt-2 text-sm text-[#C9CDD6] leading-relaxed">{activeVideo.summary}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
