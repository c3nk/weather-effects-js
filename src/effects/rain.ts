import { clamp } from './utils';

export interface EffectOptions {
  intensity?: number;
  windSpeed?: number;
  density?: number;
  mode?: 'day' | 'night';
  container: HTMLElement;
}

export function mount(opts: EffectOptions): () => void {
  const root = document.createElement('div');
  root.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none';
  const intensity = clamp(opts.intensity, 60);
  const density = clamp(opts.density, 40);
  const wind = clamp(opts.windSpeed, 10);
  const count = Math.round(density * 2.7);
  const color = opts.mode === 'night' ? 'rgba(147,197,253,.85)' : 'rgba(30,58,138,.85)';
  for (let i = 0; i < count; i++) {
    const d = document.createElement('i');
    const left = Math.random() * 100;
    const h = Math.round(8 + Math.random() * 14);
    const delay = (Math.random() * -2).toFixed(2);
    const speed = 0.9 - Math.min(0.6, intensity / 200) + Math.random() * 0.6;
    const drift = (wind * 0.35).toFixed(1);
    d.style.cssText = `position:absolute;top:-10%;left:${left}%;width:1px;height:${h}px;background:${color};opacity:${0.35 + Math.random() * 0.55};--wind-drift:${drift}vw;animation:rainFall ${speed}s ${delay}s linear infinite`;
    root.appendChild(d);
  }
  const style = document.createElement('style');
  style.textContent = '@keyframes rainFall{to{transform:translate3d(var(--wind-drift),120vh,0)}}';
  opts.container.appendChild(style);
  opts.container.appendChild(root);
  return () => { style.remove(); root.remove(); };
}


