import type { ReactNode } from 'react';
import { ImagePanel, SlideHeader, BulletList, AccentBadge } from './SlidePrimitives';
import { GlassCard } from './GlassCard';
import { MetricsCard } from './MetricsCard';

/**
 * Standardized slide layout templates for consistent design across all slides.
 * Each template defines a specific grid ratio and image positioning.
 */

// =============================================================================
// LAYOUT TEMPLATES
// =============================================================================

/**
 * Layout A: Content Left, Image Right (1:1 ratio)
 * Best for: Overview slides with balanced content and image
 */
export function LayoutA({
  header,
  bullets,
  metrics,
  cards,
  image
}: {
  header: { eyebrow: string; title: ReactNode; description: ReactNode };
  bullets?: string[];
  metrics?: Array<{ metric: string; label: string; description?: string; accentColor?: 'cyan' | 'blue' | 'violet' | 'green' | 'gold' }>;
  cards?: Array<{ title: string; subtitle?: string; accent: 'cyan' | 'blue' | 'violet' | 'green' | 'gold' | 'pink' }>;
  image: { src: string; alt: string; caption?: string };
}) {
  return (
    <div className="grid h-full gap-6 lg:grid-cols-[1fr_1fr]">
      {/* Left Column - Content */}
      <div className="flex flex-col gap-5">
        <SlideHeader
          eyebrow={header.eyebrow}
          title={header.title}
          description={header.description}
        />
        
        {bullets && <BulletList items={bullets} />}
        
        {metrics && (
          <div className="grid gap-3 sm:grid-cols-2">
            {metrics.map((m, i) => (
              <MetricsCard key={i} {...m} />
            ))}
          </div>
        )}
        
        {cards && (
          <div className="grid gap-3 sm:grid-cols-2">
            {cards.map((card, i) => (
              <GlassCard key={i} {...card} compact />
            ))}
          </div>
        )}
      </div>

      {/* Right Column - Image */}
      <div className="flex flex-col gap-5 max-h-[400px]">
        <ImagePanel
          src={image.src}
          alt={image.alt}
          caption={image.caption}
          className="max-h-[400px] object-contain"
        />
      </div>
    </div>
  );
}

/**
 * Layout B: Image Left, Content Right (45:55 ratio)
 * Best for: Slides where image is primary focus
 */
export function LayoutB({
  header,
  bullets,
  metrics,
  cards,
  image
}: {
  header: { eyebrow: string; title: ReactNode; description: ReactNode };
  bullets?: string[];
  metrics?: Array<{ metric: string; label: string; description?: string; accentColor?: 'cyan' | 'blue' | 'violet' | 'green' | 'gold' }>;
  cards?: Array<{ title: string; subtitle?: string; accent: 'cyan' | 'blue' | 'violet' | 'green' | 'gold' | 'pink' }>;
  image: { src: string; alt: string; caption?: string };
}) {
  return (
    <div className="grid h-full gap-6 xl:grid-cols-[0.45fr_0.55fr]">
      {/* Left Column - Image */}
      <div className="flex flex-col gap-4 max-h-[420px]">
        <ImagePanel
          src={image.src}
          alt={image.alt}
          caption={image.caption}
          className="max-h-[420px] object-contain"
        />
      </div>

      {/* Right Column - Content */}
      <div className="flex flex-col gap-5">
        <SlideHeader
          eyebrow={header.eyebrow}
          title={header.title}
          description={header.description}
        />
        
        {bullets && <BulletList items={bullets} />}
        
        {metrics && (
          <div className="grid gap-3 sm:grid-cols-2">
            {metrics.map((m, i) => (
              <MetricsCard key={i} {...m} />
            ))}
          </div>
        )}
        
        {cards && (
          <div className="grid gap-3">
            {cards.map((card, i) => (
              <GlassCard key={i} {...card} compact />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Layout C: Header + Grid Cards (no image)
 * Best for: Overview/agenda slides
 */
export function LayoutC({
  header,
  cards,
  columns = 3
}: {
  header: { eyebrow: string; title: ReactNode; description: ReactNode };
  cards: Array<{ title: string; subtitle?: string; icon?: ReactNode; accent: 'cyan' | 'blue' | 'violet' | 'green' | 'gold' | 'pink' }>;
  columns?: 2 | 3;
}) {
  const gridCols = columns === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 xl:grid-cols-3';
  
  return (
    <div className="flex h-full flex-col gap-6">
      <SlideHeader
        eyebrow={header.eyebrow}
        title={header.title}
        description={header.description}
        align="center"
        className="mx-auto"
      />
      
      <div className={`grid flex-1 gap-4 ${gridCols}`}>
        {cards.map((card, i) => (
          <GlassCard key={i} {...card} />
        ))}
      </div>
    </div>
  );
}

/**
 * Layout D: Two-column with bottom cards
 * Best for: Content-heavy slides with supporting cards
 */
export function LayoutD({
  header,
  bullets,
  metrics,
  bottomCards,
  bottomImage
}: {
  header: { eyebrow: string; title: ReactNode; description: ReactNode };
  bullets?: string[];
  metrics?: Array<{ metric: string; label: string; description?: string; accentColor?: 'cyan' | 'blue' | 'violet' | 'green' | 'gold' }>;
  bottomCards?: Array<{ title: string; subtitle?: string; accent: 'cyan' | 'blue' | 'violet' | 'green' | 'gold' | 'pink' }>;
  bottomImage?: { src: string; alt: string; caption?: string };
}) {
  return (
    <div className="grid h-full gap-6 lg:grid-cols-[1fr_1fr]">
      {/* Left Column */}
      <div className="flex flex-col gap-5">
        <SlideHeader
          eyebrow={header.eyebrow}
          title={header.title}
          description={header.description}
        />
        
        {bullets && <BulletList items={bullets} />}
        
        {metrics && (
          <div className="grid gap-3 sm:grid-cols-2">
            {metrics.map((m, i) => (
              <MetricsCard key={i} {...m} />
            ))}
          </div>
        )}
      </div>

      {/* Right Column */}
      <div className="flex flex-col gap-5 max-h-[400px]">
        {bottomImage && (
          <ImagePanel
            src={bottomImage.src}
            alt={bottomImage.alt}
            caption={bottomImage.caption}
            className="max-h-[400px] object-contain"
          />
        )}
        
        {bottomCards && (
          <div className="grid gap-3 sm:grid-cols-2">
            {bottomCards.map((card, i) => (
              <GlassCard key={i} {...card} compact />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Layout E: Full-width with badges and cards
 * Best for: Closing/summary slides
 */
export function LayoutE({
  header,
  badges,
  cards,
  image
}: {
  header: { eyebrow: string; title: ReactNode; description: ReactNode };
  badges?: string[];
  cards?: Array<{ title: string; subtitle?: string; icon?: ReactNode; accent: 'cyan' | 'blue' | 'violet' | 'green' | 'gold' | 'pink' }>;
  image?: { src: string; alt: string; caption?: string };
}) {
  return (
    <div className="grid h-full gap-6 lg:grid-cols-[1fr_1fr]">
      {/* Left Column */}
      <div className="flex flex-col justify-between gap-5">
        <div className="flex flex-col gap-4">
          <SlideHeader
            eyebrow={header.eyebrow}
            title={header.title}
            description={header.description}
          />
          
          {badges && (
            <div className="flex flex-wrap gap-2">
              {badges.map((badge, i) => (
                <AccentBadge key={i} tone={i % 2 === 0 ? 'cyan' : 'violet'}>
                  {badge}
                </AccentBadge>
              ))}
            </div>
          )}
        </div>
        
        {cards && (
          <div className="grid gap-3 sm:grid-cols-2">
            {cards.map((card, i) => (
              <GlassCard key={i} {...card} compact />
            ))}
          </div>
        )}
      </div>

      {/* Right Column */}
      {image && (
        <div className="flex flex-col gap-5 max-h-[350px]">
          <ImagePanel
            src={image.src}
            alt={image.alt}
            caption={image.caption}
            className="max-h-[350px] object-contain"
          />
        </div>
      )}
    </div>
  );
}

// Export all components for direct usage
export { ImagePanel, SlideHeader, BulletList, AccentBadge, GlassCard, MetricsCard };

// =============================================================================
// NEW: Simple Layout Components for refactored slides
// =============================================================================

interface TwoColumnLayoutProps {
  children: [React.ReactNode, React.ReactNode];
  contentRatio?: number;
  reverseOnMobile?: boolean;
  imageHeight?: 'fixed' | 'flex' | 'full';
}

/**
 * TwoColumnLayout - Consistent layout template for all slides
 * Features:
 * - Consistent grid ratio (content/image)
 * - Fixed max-height for image panel to prevent overflow
 * - Mobile responsive with stacking
 */
export function TwoColumnLayout({ 
  children,
  contentRatio = 0.52,
  reverseOnMobile = false,
  imageHeight = 'flex'
}: TwoColumnLayoutProps) {
  const [leftContent, rightContent] = children;
  
  const imageHeightClass = {
    fixed: 'max-h-[380px]',
    flex: 'max-h-[420px]',
    full: 'h-full'
  }[imageHeight];
  
  const colStyle = contentRatio 
    ? { gridTemplateColumns: `minmax(0, ${contentRatio}fr) minmax(0, ${1-contentRatio}fr)` }
    : undefined;
  
  return (
    <div 
      className={`grid h-full w-full gap-8 ${reverseOnMobile ? 'lg:grid-flow-col-dense' : ''}`}
      style={colStyle}
    >
      <div className={`flex flex-col min-w-0 ${reverseOnMobile ? 'lg:col-start-2' : ''}`}>
        {leftContent}
      </div>
      
      <div className={`flex items-center justify-center min-w-0 ${imageHeightClass} ${reverseOnMobile ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
        {rightContent}
      </div>
    </div>
  );
}
