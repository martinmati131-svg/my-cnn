
import React from 'react';
import { Card } from './Card';

interface ResultDisplayProps {
  result: number[];
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  if (result.length === 0) {
    return null;
  }

  const resultString = result.join(', ');

  return (
    <Card>
      <h2 className="text-xl font-bold text-sky-400 mb-4">Result: (f * g)(n)</h2>
      <div className="bg-slate-900 rounded-md p-4 max-h-48 overflow-y-auto">
        <p className="text-slate-300 font-mono break-words">
          [{resultString}]
        </p>
      </div>
      <p className="text-sm text-slate-500 mt-2">
        Length: {result.length}
      </p>
    </Card>
  );
};
