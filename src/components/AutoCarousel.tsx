import {type ReactNode, useEffect, useRef} from 'react';

interface AutoCarouselProps {
  className: string;
  children: ReactNode;
  speed?: number;
}

export function AutoCarousel({className, children, speed = 0.45}: AutoCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const visibleRef = useRef(false);
  const halfWidthRef = useRef(0);
  const resumeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let rafId = 0;

    const measure = () => {
      halfWidthRef.current = el.scrollWidth / 2;
    };
    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(el);

    const startLoop = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId === 0) return;
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const tick = () => {
      if (!visibleRef.current || document.hidden) {
        rafId = 0;
        return;
      }
      const half = halfWidthRef.current;
      if (!pausedRef.current && half > 0) {
        el.scrollLeft += speed;
        if (el.scrollLeft >= half) {
          el.scrollLeft -= half;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !document.hidden) {
          measure();
          startLoop();
        } else {
          stopLoop();
        }
      },
      {rootMargin: '120px 0px'}
    );
    intersectionObserver.observe(el);

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else if (visibleRef.current) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const pause = () => {
      pausedRef.current = true;
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
      resumeTimerRef.current = window.setTimeout(() => {
        pausedRef.current = false;
      }, 1600);
    };

    const events: (keyof HTMLElementEventMap)[] = ['pointerdown', 'touchstart', 'wheel'];
    events.forEach((ev) => el.addEventListener(ev, pause, {passive: true}));

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
      events.forEach((ev) => el.removeEventListener(ev, pause));
    };
  }, [speed]);

  return (
    <div ref={scrollRef} className={className}>
      {children}
      {children}
    </div>
  );
}
