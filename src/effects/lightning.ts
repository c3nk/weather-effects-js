import { clamp } from './utils';

export interface EffectOptions {
  intensity?: number;
  windSpeed?: number;
  density?: number;
  mode?: 'day'|'night';
  container: HTMLElement;
}

export function mount(opts: EffectOptions): () => void {
  const root = document.createElement('div');
  root.style.cssText = 'position:absolute;inset:0;pointer-events:none';
  const flash = document.createElement('div');
  flash.style.cssText = 'position:absolute;inset:0;background:rgba(255,255,255,0);mix-blend-mode:screen';
  root.appendChild(flash);
  opts.container.appendChild(root);
  let timer = 0 as number | undefined;
  const pendingFlashes = new Set<number>();
  function strike() {
    flash.style.background = 'rgba(255,255,255,.9)';
    const timeout = window.setTimeout(() => {
      flash.style.background = 'rgba(255,255,255,0)';
      pendingFlashes.delete(timeout);
    }, 100);
    pendingFlashes.add(timeout);
  }
  const intensity = clamp(opts.intensity, 50);
  const period = Math.max(500, 2400 - intensity * 16);
  timer = window.setInterval(() => {
    strike();
    if (Math.random() < 0.35) {
      const timeout = window.setTimeout(() => {
        pendingFlashes.delete(timeout);
        strike();
      }, 120);
      pendingFlashes.add(timeout);
    }
  }, period);
  return () => {
    if (timer) clearInterval(timer);
    pendingFlashes.forEach(clearTimeout);
    pendingFlashes.clear();
    root.remove();
  };
}


