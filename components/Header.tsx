
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
        Convolution <span className="text-sky-400">Resolver</span>
      </h1>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-400">
        Visualize the discrete convolution of two signals in real-time.
      </p>
    </header>
  );
};
