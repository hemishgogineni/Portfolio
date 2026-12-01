import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Contrast, Maximize2, ZoomIn, ZoomOut } from 'lucide-react';
import {
  PHOTOGRAPHY_CATEGORIES,
  PHOTOGRAPHY_ITEMS,
  type PhotoEntry,
  type PhotographyCategory,
} from '../../data/photography';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useJellyVelocity } from '../../hooks/useJellyVelocity';
import { LiquidGlassButton, LiquidGlassIconButton, LiquidGlassModal } from '../LiquidGlass';
import './PhotographyGallery.css';

function PhotoMasonryTile({
  photo,
  onSelect,
  reducedMotion,
}: {
  photo: PhotoEntry;
  onSelect: (p: PhotoEntry) => void;
  reducedMotion: boolean;
}) {
  const tileRef = useRef<HTMLButtonElement>(null);
  useJellyVelocity(tileRef, 0.8, reducedMotion);

  return (
    <motion.button
      ref={tileRef}
      layout
      type="button"
      onClick={() => onSelect(photo)}
      data-cursor-label="VIEW"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="lg-surface photo-tile jelly-surface"
    >
      <div className="photo-tile__media" style={{ aspectRatio: photo.aspectRatio }}>
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className="photo-tile__img"
        />
        <div className="photo-tile__overlay">
          <div>
            <span className="photo-tile__cat">{photo.category}</span>
            <h3 className="photo-tile__title">{photo.title}</h3>
          </div>
          <span className="photo-tile__expand" aria-hidden="true">
            <Maximize2 size={14} />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export function PhotographyGallery() {
  const [activeCategory, setActiveCategory] = useState<PhotographyCategory>('All');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [monochromeMode, setMonochromeMode] = useState(false);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const filteredPhotos =
    activeCategory === 'All'
      ? PHOTOGRAPHY_ITEMS
      : PHOTOGRAPHY_ITEMS.filter((item) => item.category === activeCategory);

  const selectedPhoto = activePhotoIndex !== null ? filteredPhotos[activePhotoIndex] ?? null : null;

  const handleOpen = (photo: PhotoEntry) => {
    const idx = filteredPhotos.findIndex((p) => p.id === photo.id);
    setZoomed(false);
    setActivePhotoIndex(idx >= 0 ? idx : 0);
  };

  const stepPhoto = (delta: number) => {
    if (activePhotoIndex === null || filteredPhotos.length === 0) return;
    setZoomed(false);
    setActivePhotoIndex(
      (activePhotoIndex + delta + filteredPhotos.length) % filteredPhotos.length
    );
  };

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepPhoto(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPhoto(-1);
      } else if (e.key.toLowerCase() === 'z') {
        setZoomed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div>
      {/* Category Pills */}
      <div
        role="tablist"
        aria-label="Photography categories"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem',
          marginBottom: '2.25rem',
        }}
      >
        {PHOTOGRAPHY_CATEGORIES.map((category) => {
          const active = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveCategory(category);
                setActivePhotoIndex(null);
              }}
              data-cursor-magnetic="true"
              className={`lg-surface lg-btn lg-btn--sm ${active ? 'lg-btn--primary' : 'lg-btn--ghost'}`}
              style={{
                color: active ? 'var(--highlight)' : 'var(--text-secondary)',
                borderColor: active ? 'rgba(255,255,255,0.28)' : undefined,
              }}
            >
              <span className="lg-surface__content">{category}</span>
            </button>
          );
        })}
      </div>

      {/* Masonry Layout */}
      <div className="photo-masonry">
        <AnimatePresence mode="popLayout">
          {filteredPhotos.map((photo) => (
            <PhotoMasonryTile
              key={photo.id}
              photo={photo}
              onSelect={handleOpen}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Full-Screen Liquid Glass Viewer */}
      <LiquidGlassModal
        open={selectedPhoto !== null}
        onClose={() => {
          setZoomed(false);
          setActivePhotoIndex(null);
        }}
        title={selectedPhoto ? `${selectedPhoto.category} — ${selectedPhoto.title}` : undefined}
        fullViewport
      >
        {selectedPhoto && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div
              style={{
                position: 'relative',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                background: '#01000C',
                border: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                maxHeight: '68vh',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedPhoto.id}
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: zoomed ? 1.38 : 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setZoomed((z) => !z)}
                  style={{
                    maxHeight: '66vh',
                    width: 'auto',
                    maxWidth: '100%',
                    objectFit: 'contain',
                    cursor: zoomed ? 'zoom-out' : 'zoom-in',
                    filter: monochromeMode ? 'grayscale(1) contrast(1.08)' : 'none',
                    transition: 'filter 0.35s ease',
                  }}
                />
              </AnimatePresence>

              {/* Floating Liquid Glass Viewer Controls */}
              <div
                style={{
                  position: 'absolute',
                  insetInline: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  pointerEvents: 'none',
                }}
              >
                <div style={{ pointerEvents: 'auto' }}>
                  <LiquidGlassIconButton
                    label="Previous photograph"
                    cursorLabel="PREV"
                    onClick={() => stepPhoto(-1)}
                  >
                    <ChevronLeft size={18} />
                  </LiquidGlassIconButton>
                </div>
                <div style={{ pointerEvents: 'auto' }}>
                  <LiquidGlassIconButton
                    label="Next photograph"
                    cursorLabel="NEXT"
                    onClick={() => stepPhoto(1)}
                  >
                    <ChevronRight size={18} />
                  </LiquidGlassIconButton>
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--text-primary)' }}>
                  {selectedPhoto.caption}
                </p>
                <p
                  style={{
                    marginTop: '0.35rem',
                    fontSize: '0.74rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {selectedPhoto.locationOrMeta} · Arrow keys to navigate · Z to toggle zoom
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span
                  style={{
                    fontSize: '0.76rem',
                    color: 'var(--metallic-silver)',
                    fontVariantNumeric: 'tabular-nums',
                    marginRight: '0.35rem',
                  }}
                >
                  {(activePhotoIndex ?? 0) + 1} / {filteredPhotos.length}
                </span>

                <LiquidGlassButton
                  size="sm"
                  variant={monochromeMode ? 'primary' : 'ghost'}
                  cursorLabel="TONE"
                  onClick={() => setMonochromeMode((m) => !m)}
                >
                  <Contrast size={14} />
                  <span>{monochromeMode ? 'Silver Mono' : 'Natural Tone'}</span>
                </LiquidGlassButton>

                <LiquidGlassIconButton
                  label={zoomed ? 'Zoom out' : 'Zoom in'}
                  size="sm"
                  cursorLabel={zoomed ? 'RESET' : 'ZOOM'}
                  onClick={() => setZoomed((z) => !z)}
                >
                  {zoomed ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
                </LiquidGlassIconButton>
              </div>
            </div>
          </div>
        )}
      </LiquidGlassModal>
    </div>
  );
}
