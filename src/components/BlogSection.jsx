import React, { useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/travelData';
import SmartImage from './SmartImage';

export default function BlogSection({ onSelectPost }) {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? BLOG_POSTS : BLOG_POSTS.slice(0, 3);

  return (
    <section id="blog" className="py-12 sm:py-16">
      <div className="container-editorial">
        {/* Heading row matching reference */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif text-[34px] sm:text-[42px] font-bold leading-[1.08] tracking-[-0.02em] text-ink">
              Travel Blog
            </h2>
            <p className="mt-1.5 text-[14.5px] text-body">
              Tips, guides and inspiration for your Kashmir &amp; Ladakh journey.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto text-[13.5px] font-semibold text-ink hover:text-neutral-600 transition"
          >
            <span>{showAll ? 'Show Fewer Articles' : 'View All Articles'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Clean 3-column horizontal cards matching reference */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayed.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => onSelectPost(post)}
              className="group flex flex-col text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ink rounded-[18px]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-sand shadow-card">
                <SmartImage
                  src={post.image}
                  fallbackSrc={post.fallbackImage}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-white/95 backdrop-blur-sm px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="mt-3.5 px-0.5">
                <div className="flex items-center gap-2 text-[11.5px] font-medium text-muted">
                  <span>{post.date}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-1.5 font-serif text-[19px] font-bold leading-snug text-ink group-hover:text-neutral-600 transition">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-body line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
