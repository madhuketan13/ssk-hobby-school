import type { ReactNode } from 'react';

export default function NotebookPage({ section, children }: { section: string; children: ReactNode }) {
  return (
    <div className="practice-desk">
      <div className="desk-heading">
        <span><i aria-hidden="true" /> {section}</span>
        <span>Hyderabad, India</span>
      </div>
      {children}
    </div>
  );
}
