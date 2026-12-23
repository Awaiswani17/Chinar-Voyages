import React, { useEffect } from 'react';
import { X, Clock, ArrowRight } from 'lucide-react';
import SmartImage from './SmartImage';

export default function BlogModal({ post, onClose, onExploreRegion }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!post) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={post.title}
    >
      <article
        className="animate-modal-in relative max-h-[92vh] w-full max-w-[740px] overflow-y-auto rounded-[28px] bg-canvas shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-md hover:bg-white transition"
          aria-label="Close article"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative h-[240px] sm:h-[300px] w-full overflow-hidden rounded-t-[28px]">
          <SmartImage
            src={post.image}
            fallbackSrc={post.fallbackImage}
            alt={post.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-muted">
            <span className="rounded-full bg-ink text-white px-3 py-0.5 text-[10.5px] uppercase tracking-[0.08em]">
              {post.category}
            </span>
            <span>{post.date}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {post.readTime}
            </span>
          </div>

          <h2 className="mt-4 font-serif text-[28px] sm:text-[34px] font-bold leading-tight text-ink">
            {post.title}
          </h2>
          <p className="mt-2 text-xs font-medium text-muted">By {post.author}</p>

          <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-body">
            {post.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-hairline bg-sand/70 p-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                Ready to experience it?
              </div>
              <div className="font-serif text-lg font-bold text-ink">
                Explore {post.relatedRegion} Tour Packages
              </div>
            </div>
            <button
              type="button"
              onClick={() => onExploreRegion(post.relatedRegion)}
              className="btn-primary py-2.5 px-5 text-xs"
            >
              <span>View Packages</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
