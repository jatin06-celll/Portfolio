import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-board-subtle border-t-2 border-dashed border-board-line text-center">
      <div className="container mx-auto px-6">
        <p className="text-board-muted font-hand text-xl tracking-wide">
          Built with React, Tailwind, and Node.js principles.
        </p>
      </div>
    </footer>
  );
};
