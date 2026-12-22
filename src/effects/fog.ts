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
  root.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none';
  const intensity = clamp(opts.intensity, 50);
  const wind = clamp(opts.windSpeed, 10);
  const blur = 6 + Math.round(intensity / 6);
  const movement = 5 + wind / 2;
  const opacity = 0.25 + intensity / 200;
  const layer = (scale: number, delay: number) => {
    const f = document.createElement('div');
    const color = opts.mode === 'night' ? 'rgba(203,213,225,.42)' : 'rgba(255,255,255,.5)';
    f.style.cssText = `position:absolute;inset:-10%;background:radial-gradient(60% 40% at 50% 20%, ${color}, transparent 60%),radial-gradient(70% 50% at 20% 80%, ${color}, transparent 60%);filter:blur(${blur}px);opacity:${opacity};--fog-start:-${movement}%;--fog-end:${movement}%;animation:fogMove ${scale > 1 ? 16 : 12}s ${-delay}s ease-in-out infinite alternate`;
    return f;
  };
  root.appendChild(layer(1, Math.random() * 10));
  root.appendChild(layer(1.4, Math.random() * 14));
  const style = document.createElement('style');
  style.textContent = '@keyframes fogMove{from{transform:translateX(var(--fog-start))} to{transform:translateX(var(--fog-end))}}';
  opts.container.appendChild(style);
  opts.container.appendChild(root);
  return () => { style.remove(); root.remove(); };
}


