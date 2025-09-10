
import React, { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { FunctionInput } from './components/FunctionInput';
import { ConvolutionChart } from './components/ConvolutionChart';
import { Card } from './components/Card';
import { Button } from './components/Button';
import { calculateConvolution, parseInputString } from './utils/convolution';
import type { ChartDataPoint } from './types';
import { ResultDisplay } from './components/ResultDisplay';

const App: React.FC = () => {
  const [fInput, setFInput] = useState<string>('1, 2, 3, 2, 1');
  const [gInput, setGInput] = useState<string>('0.5, 1, 0.5');
  const [fData, setFData] = useState<number[]>([]);
  const [gData, setGData] = useState<number[]>([]);
  const [resultData, setResultData] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleResolve = useCallback(() => {
    setError(null);
    const parsedF = parseInputString(fInput);
    const parsedG = parseInputString(gInput);

    if (parsedF.length === 0 || parsedG.length === 0) {
      setError('Both functions must have at least one numeric value.');
      setFData([]);
      setGData([]);
      setResultData([]);
      return;
    }

    setFData(parsedF);
    setGData(parsedG);
    const convolutionResult = calculateConvolution(parsedF, parsedG);
    setResultData(convolutionResult);
  }, [fInput, gInput]);
  
  // eslint-disable-next-line react-hooks/exhaustive-deps
  React.useEffect(() => {
      handleResolve();
  }, []);

  const chartData = useMemo<ChartDataPoint[]>(() => {
    if (resultData.length === 0) return [];
    
    const maxLength = Math.max(fData.length, gData.length, resultData.length);
    const data: ChartDataPoint[] = [];

    for (let i = 0; i < maxLength; i++) {
      data.push({
        index: i,
        f: i < fData.length ? fData[i] : undefined,
        g: i < gData.length ? gData[i] : undefined,
        result: i < resultData.length ? resultData[i] : undefined,
      });
    }
    return data;
  }, [fData, gData, resultData]);

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 flex flex-col gap-8">
            <Card>
              <h2 className="text-xl font-bold text-sky-400 mb-4">Input Functions</h2>
              <div className="space-y-6">
                <FunctionInput
                  id="function-f"
                  label="Function f(n)"
                  value={fInput}
                  onChange={(e) => setFInput(e.target.value)}
                  onClear={() => setFInput('')}
                  placeholder="e.g., 1, 2, 3"
                />
                <FunctionInput
                  id="function-g"
                  label="Function g(n)"
                  value={gInput}
                  onChange={(e) => setGInput(e.target.value)}
                  onClear={() => setGInput('')}
                  placeholder="e.g., 0.5, 1, 0.5"
                />
              </div>
              {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
              <Button onClick={handleResolve} className="mt-6 w-full">
                Resolve Convolution
              </Button>
            </Card>
             <ResultDisplay result={resultData} />
          </div>
          <div className="lg:col-span-2">
            <Card>
              <h2 className="text-xl font-bold text-sky-400 mb-4">Visualization</h2>
              <div className="h-96 w-full mt-6">
                {chartData.length > 0 ? (
                  <ConvolutionChart data={chartData} />
                ) : (
                   <div className="flex items-center justify-center h-full text-slate-500">
                      <p>Resolve convolution to see the chart.</p>
                   </div>
                )}
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;