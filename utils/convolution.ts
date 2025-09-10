
/**
 * Parses a comma-separated string of numbers into an array of numbers.
 * @param input - The string to parse.
 * @returns An array of numbers.
 */
export const parseInputString = (input: string): number[] => {
  return input
    .split(',')
    .map(s => s.trim())
    .filter(s => s !== '')
    .map(s => parseFloat(s))
    .filter(n => !isNaN(n));
};

/**
 * Calculates the discrete convolution of two sequences.
 * @param f - The first sequence (array of numbers).
 * @param g - The second sequence (array of numbers).
 * @returns The convoluted sequence.
 */
export const calculateConvolution = (f: number[], g: number[]): number[] => {
  const M = f.length;
  const N = g.length;

  if (M === 0 || N === 0) return [];

  const resultLength = M + N - 1;
  const h = new Array(resultLength).fill(0);

  for (let n = 0; n < resultLength; n++) {
    for (let k = 0; k < M; k++) {
      if (n - k >= 0 && n - k < N) {
        h[n] += f[k] * g[n - k];
      }
    }
  }
  
  // Round to a few decimal places to avoid floating point inaccuracies
  return h.map(val => parseFloat(val.toFixed(4)));
};
