import { useEffect } from 'react';

const LOCK_MS = 520; // matches the CSS slide transition
const SWIPE_MIN = 40;

function canScrollPage(page, dir) {
  if (!page || page.scrollHeight <= page.clientHeight + 2) return false;
  return dir > 0
    ? page.scrollTop + page.clientHeight < page.scrollHeight - 2
    : page.scrollTop > 2;
}

function isInput(el) {
  return !!el?.closest?.('input, textarea, select, [contenteditable="true"]');
}

/**
 * Simple wheel, touch-swipe, and keyboard page navigation.
 * Lets overflowing pages scroll normally until reaching their top/bottom edge.
 */
export default function usePagerGestures({ pageRef, indexRef, goTo, count }) {
  useEffect(() => {
    let locked = false;
    let timer = null;
    let touchY = 0;

    const move = (dir) => {
      if (locked) return;
      const next = indexRef.current + dir;
      if (next < 0 || next >= count) return;
      if (goTo(next, { viaGesture: true })) {
        locked = true;
        clearTimeout(timer);
        timer = setTimeout(() => {
          locked = false;
        }, LOCK_MS);
      }
    };

    const onWheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.deltaY === 0) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      if (canScrollPage(pageRef.current, dir)) return;
      e.preventDefault();
      move(dir);
    };

    const onTouchStart = (e) => {
      touchY = e.touches.length === 1 && !isInput(e.target) ? e.touches[0].clientY : 0;
    };

    const onTouchEnd = (e) => {
      if (!touchY || !e.changedTouches[0]) return;
      const dy = touchY - e.changedTouches[0].clientY;
      touchY = 0;
      if (Math.abs(dy) < SWIPE_MIN) return;
      const dir = dy > 0 ? 1 : -1;
      if (!canScrollPage(pageRef.current, dir)) move(dir);
    };

    const onKeyDown = (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || isInput(e.target)) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (e.key !== 'ArrowRight' && canScrollPage(pageRef.current, 1)) return;
        e.preventDefault();
        move(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (e.key !== 'ArrowLeft' && canScrollPage(pageRef.current, -1)) return;
        e.preventDefault();
        move(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(count - 1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [pageRef, indexRef, goTo, count]);
}
