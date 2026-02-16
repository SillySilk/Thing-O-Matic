'use client';

import React from 'react';
import type { SceneDefinition, SceneConfig } from '@/lib/types/scenes';

interface SceneContentEditorProps {
  scene: SceneDefinition;
  onUpdateConfig: (configUpdates: Partial<SceneConfig>) => void;
}

const inputClass = "bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full";
const labelClass = "text-xs font-medium text-gray-400 mb-1 block";
const selectClass = "bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full";

export default function SceneContentEditor({ scene, onUpdateConfig }: SceneContentEditorProps) {
  const cfg = scene.config;

  switch (scene.type) {
    case 'textReveal': {
      const c = cfg.textReveal ?? { text: '', fontSize: 'large', revealStyle: 'fade', textAlign: 'center' };
      return (
        <div className="space-y-3">
          <div>
            <label className={labelClass}>Text</label>
            <textarea className={inputClass} rows={3} value={c.text} onChange={(e) => onUpdateConfig({ textReveal: { ...c, text: e.target.value } })} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className={labelClass}>Size</label>
              <select className={selectClass} value={c.fontSize ?? 'large'} onChange={(e) => onUpdateConfig({ textReveal: { ...c, fontSize: e.target.value as any } })}>
                <option value="small">Small</option><option value="medium">Medium</option><option value="large">Large</option><option value="xlarge">X-Large</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Reveal</label>
              <select className={selectClass} value={c.revealStyle ?? 'fade'} onChange={(e) => onUpdateConfig({ textReveal: { ...c, revealStyle: e.target.value as any } })}>
                <option value="fade">Fade</option><option value="typewriter">Typewriter</option><option value="wordByWord">Word by Word</option><option value="characterSpin">Char Spin</option><option value="glitch">Glitch</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Align</label>
              <select className={selectClass} value={c.textAlign ?? 'center'} onChange={(e) => onUpdateConfig({ textReveal: { ...c, textAlign: e.target.value as any } })}>
                <option value="left">Left</option><option value="center">Center</option><option value="right">Right</option>
              </select>
            </div>
          </div>
        </div>
      );
    }

    case 'kinetic': {
      const c = cfg.kinetic ?? { words: [], layout: 'sequential' };
      return (
        <div className="space-y-3">
          <div>
            <label className={labelClass}>Words (comma separated)</label>
            <input className={inputClass} value={(c.words ?? []).join(', ')} onChange={(e) => onUpdateConfig({ kinetic: { ...c, words: e.target.value.split(',').map(w => w.trim()).filter(Boolean) } })} />
          </div>
          <div>
            <label className={labelClass}>Layout</label>
            <select className={selectClass} value={c.layout ?? 'sequential'} onChange={(e) => onUpdateConfig({ kinetic: { ...c, layout: e.target.value as any } })}>
              <option value="sequential">Sequential</option><option value="overlap">Overlap</option><option value="bounce">Bounce</option><option value="cascade">Cascade</option>
            </select>
          </div>
        </div>
      );
    }

    case 'logoReveal': {
      const c = cfg.logoReveal ?? { logoText: '', tagline: '', revealStyle: 'scale', showTagline: true };
      return (
        <div className="space-y-3">
          <div>
            <label className={labelClass}>Logo Text</label>
            <input className={inputClass} value={c.logoText ?? ''} onChange={(e) => onUpdateConfig({ logoReveal: { ...c, logoText: e.target.value } })} />
          </div>
          <div>
            <label className={labelClass}>Tagline</label>
            <input className={inputClass} value={c.tagline ?? ''} onChange={(e) => onUpdateConfig({ logoReveal: { ...c, tagline: e.target.value } })} />
          </div>
          <div>
            <label className={labelClass}>Reveal Style</label>
            <select className={selectClass} value={c.revealStyle ?? 'scale'} onChange={(e) => onUpdateConfig({ logoReveal: { ...c, revealStyle: e.target.value as any } })}>
              <option value="fade">Fade</option><option value="scale">Scale</option><option value="draw">Draw</option><option value="particles">Particles</option><option value="glitch">Glitch</option>
            </select>
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-300">
            <input type="checkbox" checked={c.showTagline ?? true} onChange={(e) => onUpdateConfig({ logoReveal: { ...c, showTagline: e.target.checked } })} className="accent-blue-500" />
            Show tagline
          </label>
        </div>
      );
    }

    case 'callToAction': {
      const c = cfg.callToAction ?? { headline: '', buttonText: '', subheadline: '' };
      return (
        <div className="space-y-3">
          <div>
            <label className={labelClass}>Headline</label>
            <input className={inputClass} value={c.headline} onChange={(e) => onUpdateConfig({ callToAction: { ...c, headline: e.target.value } })} />
          </div>
          <div>
            <label className={labelClass}>Subheadline</label>
            <input className={inputClass} value={c.subheadline ?? ''} onChange={(e) => onUpdateConfig({ callToAction: { ...c, subheadline: e.target.value } })} />
          </div>
          <div>
            <label className={labelClass}>Button Text</label>
            <input className={inputClass} value={c.buttonText ?? ''} onChange={(e) => onUpdateConfig({ callToAction: { ...c, buttonText: e.target.value } })} />
          </div>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-300">
              <input type="checkbox" checked={c.pulsate ?? false} onChange={(e) => onUpdateConfig({ callToAction: { ...c, pulsate: e.target.checked } })} className="accent-blue-500" /> Pulsate
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-300">
              <input type="checkbox" checked={c.showArrow ?? false} onChange={(e) => onUpdateConfig({ callToAction: { ...c, showArrow: e.target.checked } })} className="accent-blue-500" /> Arrow
            </label>
          </div>
        </div>
      );
    }

    case 'productShowcase': {
      const c = cfg.productShowcase ?? { productName: '', productTagline: '' };
      return (
        <div className="space-y-3">
          <div>
            <label className={labelClass}>Product Name</label>
            <input className={inputClass} value={c.productName ?? ''} onChange={(e) => onUpdateConfig({ productShowcase: { ...c, productName: e.target.value } })} />
          </div>
          <div>
            <label className={labelClass}>Tagline</label>
            <input className={inputClass} value={c.productTagline ?? ''} onChange={(e) => onUpdateConfig({ productShowcase: { ...c, productTagline: e.target.value } })} />
          </div>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-gray-300">
              <input type="checkbox" checked={c.showGlow ?? false} onChange={(e) => onUpdateConfig({ productShowcase: { ...c, showGlow: e.target.checked } })} className="accent-blue-500" /> Glow
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-300">
              <input type="checkbox" checked={c.floatEffect ?? false} onChange={(e) => onUpdateConfig({ productShowcase: { ...c, floatEffect: e.target.checked } })} className="accent-blue-500" /> Float
            </label>
          </div>
        </div>
      );
    }

    case 'countdown': {
      const c = cfg.countdown ?? { startNumber: 0, endNumber: 100, format: 'number', countDirection: 'up' };
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div><label className={labelClass}>Start</label><input type="number" className={inputClass} value={c.startNumber ?? 0} onChange={(e) => onUpdateConfig({ countdown: { ...c, startNumber: Number(e.target.value) } })} /></div>
            <div><label className={labelClass}>End</label><input type="number" className={inputClass} value={c.endNumber ?? 100} onChange={(e) => onUpdateConfig({ countdown: { ...c, endNumber: Number(e.target.value) } })} /></div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div><label className={labelClass}>Format</label><select className={selectClass} value={c.format ?? 'number'} onChange={(e) => onUpdateConfig({ countdown: { ...c, format: e.target.value as any } })}><option value="number">Number</option><option value="percentage">Percentage</option><option value="currency">Currency</option><option value="timer">Timer</option></select></div>
            <div><label className={labelClass}>Direction</label><select className={selectClass} value={c.countDirection ?? 'up'} onChange={(e) => onUpdateConfig({ countdown: { ...c, countDirection: e.target.value as any } })}><option value="up">Up</option><option value="down">Down</option></select></div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div><label className={labelClass}>Prefix</label><input className={inputClass} value={c.prefix ?? ''} onChange={(e) => onUpdateConfig({ countdown: { ...c, prefix: e.target.value } })} /></div>
            <div><label className={labelClass}>Suffix</label><input className={inputClass} value={c.suffix ?? ''} onChange={(e) => onUpdateConfig({ countdown: { ...c, suffix: e.target.value } })} /></div>
          </div>
        </div>
      );
    }

    case 'testimonial': {
      const c = cfg.testimonial ?? { quote: '', author: '', authorTitle: '', layout: 'centered', showQuoteMarks: true };
      return (
        <div className="space-y-3">
          <div><label className={labelClass}>Quote</label><textarea className={inputClass} rows={3} value={c.quote} onChange={(e) => onUpdateConfig({ testimonial: { ...c, quote: e.target.value } })} /></div>
          <div className="grid grid-cols-2 gap-2">
            <div><label className={labelClass}>Author</label><input className={inputClass} value={c.author ?? ''} onChange={(e) => onUpdateConfig({ testimonial: { ...c, author: e.target.value } })} /></div>
            <div><label className={labelClass}>Title</label><input className={inputClass} value={c.authorTitle ?? ''} onChange={(e) => onUpdateConfig({ testimonial: { ...c, authorTitle: e.target.value } })} /></div>
          </div>
          <div><label className={labelClass}>Layout</label><select className={selectClass} value={c.layout ?? 'centered'} onChange={(e) => onUpdateConfig({ testimonial: { ...c, layout: e.target.value as any } })}><option value="centered">Centered</option><option value="left">Left</option><option value="right">Right</option></select></div>
        </div>
      );
    }

    case 'featureList': {
      const c = cfg.featureList ?? { features: [{ title: '' }], layout: 'vertical', staggerDelay: 10, showCheckmarks: true };
      const features = c.features ?? [{ title: '' }];
      return (
        <div className="space-y-3">
          {features.map((f, i) => (
            <div key={i} className="flex gap-2 items-start">
              <div className="flex-1 space-y-1">
                <input className={inputClass} placeholder={`Feature ${i + 1}`} value={f.title} onChange={(e) => { const nf = [...features]; nf[i] = { ...nf[i], title: e.target.value }; onUpdateConfig({ featureList: { ...c, features: nf } }); }} />
                <input className={inputClass} placeholder="Description (optional)" value={f.description ?? ''} onChange={(e) => { const nf = [...features]; nf[i] = { ...nf[i], description: e.target.value }; onUpdateConfig({ featureList: { ...c, features: nf } }); }} />
              </div>
              {features.length > 1 && <button onClick={() => { const nf = features.filter((_, j) => j !== i); onUpdateConfig({ featureList: { ...c, features: nf } }); }} className="text-red-400 hover:text-red-300 text-xs mt-2">Remove</button>}
            </div>
          ))}
          {features.length < 8 && <button onClick={() => onUpdateConfig({ featureList: { ...c, features: [...features, { title: '' }] } })} className="text-blue-400 hover:text-blue-300 text-xs">+ Add feature</button>}
        </div>
      );
    }

    case 'statistics': {
      const c = cfg.statistics ?? { stats: [{ value: 0, label: '' }], layout: 'row', animateNumbers: true };
      const stats = c.stats ?? [{ value: 0, label: '' }];
      return (
        <div className="space-y-3">
          {stats.map((s, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input type="number" className={`${inputClass} w-20`} value={s.value} onChange={(e) => { const ns = [...stats]; ns[i] = { ...ns[i], value: Number(e.target.value) }; onUpdateConfig({ statistics: { ...c, stats: ns } }); }} />
              <input className={inputClass} placeholder="Label" value={s.label} onChange={(e) => { const ns = [...stats]; ns[i] = { ...ns[i], label: e.target.value }; onUpdateConfig({ statistics: { ...c, stats: ns } }); }} />
              <input className={`${inputClass} w-16`} placeholder="Suffix" value={s.suffix ?? ''} onChange={(e) => { const ns = [...stats]; ns[i] = { ...ns[i], suffix: e.target.value }; onUpdateConfig({ statistics: { ...c, stats: ns } }); }} />
              {stats.length > 1 && <button onClick={() => onUpdateConfig({ statistics: { ...c, stats: stats.filter((_, j) => j !== i) } })} className="text-red-400 text-xs">X</button>}
            </div>
          ))}
          {stats.length < 6 && <button onClick={() => onUpdateConfig({ statistics: { ...c, stats: [...stats, { value: 0, label: '' }] } })} className="text-blue-400 text-xs">+ Add stat</button>}
        </div>
      );
    }

    case 'gallery':
      return <p className="text-gray-400 text-sm">Upload images in the Fine-tune step. Choose layout below.</p>;

    case 'splitScreen': {
      const c = cfg.splitScreen ?? { layout: 'horizontal' };
      return (
        <div className="space-y-3">
          <div><label className={labelClass}>Layout</label><select className={selectClass} value={c.layout ?? 'horizontal'} onChange={(e) => onUpdateConfig({ splitScreen: { ...c, layout: e.target.value as any } })}><option value="horizontal">Horizontal</option><option value="vertical">Vertical</option><option value="diagonal">Diagonal</option></select></div>
          <div><label className={labelClass}>Left Text</label><input className={inputClass} value={c.leftContent?.text ?? ''} onChange={(e) => onUpdateConfig({ splitScreen: { ...c, leftContent: { ...c.leftContent, text: e.target.value } } })} /></div>
          <div><label className={labelClass}>Right Text</label><input className={inputClass} value={c.rightContent?.text ?? ''} onChange={(e) => onUpdateConfig({ splitScreen: { ...c, rightContent: { ...c.rightContent, text: e.target.value } } })} /></div>
        </div>
      );
    }

    case 'beforeAfter': {
      const c = cfg.beforeAfter ?? { beforeLabel: 'Before', afterLabel: 'After', transitionStyle: 'slider' };
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div><label className={labelClass}>Before Label</label><input className={inputClass} value={c.beforeLabel ?? 'Before'} onChange={(e) => onUpdateConfig({ beforeAfter: { ...c, beforeLabel: e.target.value } })} /></div>
            <div><label className={labelClass}>After Label</label><input className={inputClass} value={c.afterLabel ?? 'After'} onChange={(e) => onUpdateConfig({ beforeAfter: { ...c, afterLabel: e.target.value } })} /></div>
          </div>
          <div><label className={labelClass}>Style</label><select className={selectClass} value={c.transitionStyle ?? 'slider'} onChange={(e) => onUpdateConfig({ beforeAfter: { ...c, transitionStyle: e.target.value as any } })}><option value="slider">Slider</option><option value="fade">Fade</option><option value="flip">Flip</option><option value="split">Split</option></select></div>
        </div>
      );
    }

    case 'particles': {
      const c = cfg.particles ?? { particleCount: 50, pattern: 'random', speed: 1, centerText: '' };
      return (
        <div className="space-y-3">
          <div><label className={labelClass}>Center Text</label><input className={inputClass} value={c.centerText ?? ''} onChange={(e) => onUpdateConfig({ particles: { ...c, centerText: e.target.value } })} /></div>
          <div className="grid grid-cols-3 gap-2">
            <div><label className={labelClass}>Count</label><input type="number" className={inputClass} min={10} max={200} value={c.particleCount ?? 50} onChange={(e) => onUpdateConfig({ particles: { ...c, particleCount: Number(e.target.value) } })} /></div>
            <div><label className={labelClass}>Pattern</label><select className={selectClass} value={c.pattern ?? 'random'} onChange={(e) => onUpdateConfig({ particles: { ...c, pattern: e.target.value as any } })}><option value="random">Random</option><option value="explosion">Explosion</option><option value="rain">Rain</option><option value="snow">Snow</option><option value="confetti">Confetti</option><option value="fireworks">Fireworks</option></select></div>
            <div><label className={labelClass}>Speed</label><input type="number" className={inputClass} min={0.1} max={3} step={0.1} value={c.speed ?? 1} onChange={(e) => onUpdateConfig({ particles: { ...c, speed: Number(e.target.value) } })} /></div>
          </div>
        </div>
      );
    }

    case 'transition': {
      const c = cfg.transition ?? { style: 'wipe', direction: 'right' };
      return (
        <div className="space-y-3">
          <div><label className={labelClass}>Style</label><select className={selectClass} value={c.style ?? 'wipe'} onChange={(e) => onUpdateConfig({ transition: { ...c, style: e.target.value as any } })}><option value="wipe">Wipe</option><option value="fade">Fade</option><option value="zoom">Zoom</option><option value="rotate">Rotate</option><option value="blinds">Blinds</option><option value="pixelate">Pixelate</option></select></div>
          <div><label className={labelClass}>Direction</label><select className={selectClass} value={c.direction ?? 'right'} onChange={(e) => onUpdateConfig({ transition: { ...c, direction: e.target.value as any } })}><option value="left">Left</option><option value="right">Right</option><option value="up">Up</option><option value="down">Down</option></select></div>
        </div>
      );
    }

    case 'canvas':
      return (
        <p className="text-gray-400 text-sm">
          Use the Content tab in the editor to add and arrange images and text on the canvas.
        </p>
      );

    default:
      return <p className="text-gray-500 text-sm">No editor for this scene type.</p>;
  }
}
