import React from 'react';
import { ExternalLink } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer
      className="site-footer-container"
      style={{
        marginTop: 'auto',
        borderTop: '1px solid var(--surface-border, #e2e8f0)',
        padding: '2rem 1.5rem',
        background: 'var(--surface-sunken, #eaeff4)',
        color: 'var(--slate-600, #475569)',
        fontSize: '0.9rem',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem 2rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontWeight: 600, color: 'var(--slate-900, #0f172a)' }}>NeuroHub</span>
          <span>&copy; 2026 &middot; Engineering &amp; Care Guides</span>
        </div>

        <nav
          aria-label="Footer"
          className="footer-nav"
          style={{ display: 'flex', gap: '0.5rem 1.25rem', flexWrap: 'wrap', alignItems: 'center' }}
        >
          <a
            className="footer-link"
            href="https://neurohubcare.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--slate-600, #475569)',
              textDecoration: 'none',
              padding: '8px 10px',
              minHeight: '36px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontWeight: 500,
            }}
          >
            <span>NeuroHub App</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
          <a
            className="footer-link"
            href="https://www.youtube.com/@NeuroHub-care"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--slate-600, #475569)',
              textDecoration: 'none',
              padding: '8px 10px',
              minHeight: '36px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontWeight: 500,
            }}
          >
            <span>YouTube (@NeuroHub-care)</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
          <a
            className="footer-link"
            href="https://linkedin.com/company/neurohubcare"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--slate-600, #475569)',
              textDecoration: 'none',
              padding: '8px 10px',
              minHeight: '36px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontWeight: 500,
            }}
          >
            <span>LinkedIn</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
          <a
            className="footer-link"
            href="/rss.xml"
            style={{
              color: 'var(--slate-600, #475569)',
              textDecoration: 'none',
              padding: '8px 10px',
              minHeight: '36px',
              display: 'inline-flex',
              alignItems: 'center',
              fontWeight: 500,
            }}
          >
            RSS Feed
          </a>
        </nav>
      </div>
    </footer>
  );
}
