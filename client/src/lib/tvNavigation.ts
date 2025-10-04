function getAllFocusableElements(): HTMLElement[] {
  const selector = '[tabindex="0"], a[href], button:not([disabled])';
  return Array.from(document.querySelectorAll<HTMLElement>(selector))
    .filter(el => {
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    });
}

function getElementCenter(el: HTMLElement): { x: number; y: number } {
  const rect = el.getBoundingClientRect();
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };
}

function findNearestElement(
  current: HTMLElement,
  direction: 'up' | 'down' | 'left' | 'right'
): HTMLElement | null {
  const allElements = getAllFocusableElements();
  const currentCenter = getElementCenter(current);
  
  let candidates = allElements.filter(el => {
    if (el === current) return false;
    const center = getElementCenter(el);
    
    switch (direction) {
      case 'up':
        return center.y < currentCenter.y - 20;
      case 'down':
        return center.y > currentCenter.y + 20;
      case 'left':
        return center.x < currentCenter.x - 20;
      case 'right':
        return center.x > currentCenter.x + 20;
    }
  });

  if (candidates.length === 0) return null;

  candidates.sort((a, b) => {
    const aCenter = getElementCenter(a);
    const bCenter = getElementCenter(b);
    
    let aDistance: number;
    let bDistance: number;
    
    if (direction === 'up' || direction === 'down') {
      const dy = direction === 'up' ? currentCenter.y - aCenter.y : aCenter.y - currentCenter.y;
      const dx = Math.abs(currentCenter.x - aCenter.x);
      aDistance = Math.sqrt(dy * dy + dx * dx * 0.5);
      
      const dy2 = direction === 'up' ? currentCenter.y - bCenter.y : bCenter.y - currentCenter.y;
      const dx2 = Math.abs(currentCenter.x - bCenter.x);
      bDistance = Math.sqrt(dy2 * dy2 + dx2 * dx2 * 0.5);
    } else {
      const dx = direction === 'left' ? currentCenter.x - aCenter.x : aCenter.x - currentCenter.x;
      const dy = Math.abs(currentCenter.y - aCenter.y);
      aDistance = Math.sqrt(dx * dx + dy * dy * 0.5);
      
      const dx2 = direction === 'left' ? currentCenter.x - bCenter.x : bCenter.x - currentCenter.x;
      const dy2 = Math.abs(currentCenter.y - bCenter.y);
      bDistance = Math.sqrt(dx2 * dx2 + dy2 * dy2 * 0.5);
    }
    
    return aDistance - bDistance;
  });

  return candidates[0] || null;
}

export function initTVNavigation() {
  const handleKeyDown = (e: KeyboardEvent) => {
    const focusedElement = document.activeElement as HTMLElement;
    
    if (!focusedElement || focusedElement === document.body) {
      const firstFocusable = getAllFocusableElements()[0];
      if (firstFocusable && ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) {
        e.preventDefault();
        firstFocusable.focus();
      }
      return;
    }

    if (e.key === 'Enter' && focusedElement instanceof HTMLElement) {
      e.preventDefault();
      focusedElement.click();
      return;
    }

    let direction: 'up' | 'down' | 'left' | 'right' | null = null;
    
    switch (e.key) {
      case 'ArrowUp':
        direction = 'up';
        break;
      case 'ArrowDown':
        direction = 'down';
        break;
      case 'ArrowLeft':
        direction = 'left';
        break;
      case 'ArrowRight':
        direction = 'right';
        break;
    }

    if (direction) {
      const nextElement = findNearestElement(focusedElement, direction);
      if (nextElement) {
        e.preventDefault();
        nextElement.focus();
        nextElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'center',
        });
      }
    }
  };

  document.addEventListener('keydown', handleKeyDown);

  const observer = new MutationObserver(() => {
    if (!document.activeElement || document.activeElement === document.body) {
      const firstFocusable = getAllFocusableElements()[0];
      if (firstFocusable) {
        firstFocusable.focus();
      }
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  return () => {
    document.removeEventListener('keydown', handleKeyDown);
    observer.disconnect();
  };
}
