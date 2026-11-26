// src/components/gravity/PaletteDrawer.jsx
const PALETTES = [
    { id: 'roseGold', name: 'Royal Blue & Pearl', swatch: '#2f69ff', desc: 'Hyper-distinct cobalt spheres in soft white-slate gradients.' },
    { id: 'pinkBlush', name: 'Rose Blush & Crème', swatch: '#ffa6b3', desc: 'Sweet candy pinks and strawberry accents in a pearl studio.' },
    { id: 'voltLime', name: 'Volt Lime & Slate', swatch: '#e1fc03', desc: 'Electric neon volt-lime against a clean white-slate horizon.' },
    { id: 'arcticBlue', name: 'Arctic Sky & Crystal', swatch: '#96e5ff', desc: 'Cool arctic crystal blues with a translucent glass sheen.' },
];

export default function PaletteDrawer({ open, onClose, selected, onSelect }) {
    return (
        <>
            <div className={`g-scrim ${open ? 'open' : ''}`} onClick={onClose} />
            <aside className={`g-drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
                <div className="drawer-head">
                    <div className="drawer-title">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                            <path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4" />
                        </svg>
                        Studio Controls
                    </div>
                    <button className="close-btn" onClick={onClose} aria-label="Close controls">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="m18 6-12 12M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <p className="drawer-note">
                    Set the hero sphere palette. As you scroll, the scene morphs to volt-lime, then rose-pink as the heart assembles.
                </p>
                <div className="palette-heading">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                        <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
                    </svg>
                    Hero Palette Shaders
                </div>
                <div className="palette-list">
                    {PALETTES.map((p) => (
                        <button
                            key={p.id}
                            className={`palette-option ${selected === p.id ? 'selected' : ''}`}
                            onClick={() => onSelect(p.id)}
                        >
                            <div className="palette-top">
                                {p.name}
                                <i className="swatch" style={{ background: p.swatch }} />
                            </div>
                            <p>{p.desc}</p>
                        </button>
                    ))}
                </div>
                <div className="drawer-bottom">
                    <div className="engine-note">
                        RENDER ENGINE / THREE.JS WEBGL<br />
                        DYNAMICS SOLVER / 3D COLLISION VERLET
                    </div>
                    <button className="reset-btn" onClick={() => onSelect('roseGold')}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                            <path d="M3 3v5h5" />
                        </svg>
                        Reset Defaults
                    </button>
                </div>
            </aside>
        </>
    );
}