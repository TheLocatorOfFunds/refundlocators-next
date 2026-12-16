'use client';

export default function StickyBar() {
  return (
    <div style={{
      position: 'fixed', insetInline: 0, bottom: 0, zIndex: 200,
      background: 'rgba(5,17,31,.92)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
      borderTop: '1px solid var(--border)',
      padding: '10px 16px', paddingBottom: 'max(10px, env(safe-area-inset-bottom))',
      display: 'flex', gap: 10,
    }}>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{
          flex: 1, minHeight: 46, background: 'var(--glass)', color: 'var(--cream)',
          border: '1px solid var(--border)', borderRadius: 'var(--r-md)',
          font: '600 14px var(--font)', cursor: 'pointer',
        }}
      >💬 Ask Lauren</button>
    </div>
  );
}
