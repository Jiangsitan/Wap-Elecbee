declare module 'chroma-js' {
  export default chroma;
  const chroma: ChromaStatic;

  interface ChromaStatic {
    (color: string | number | number[]): Color;
    average(colors: string[], mode?: string): Color;
    bezier(colors: string[]): (t: number) => Color;
    blend(color1: string, color2: string, mode: string): Color;
    brewer: Record<string, string[]>;
    cubehelix(): Cubehelix;
    mix(color1: string, color2: string, f?: number, colorSpace?: string): Color;
    random(): Color;
    scale(colors?: string[]): Scale;
    valid(color: string): boolean;
  }

  interface Color {
    alpha(a: number): Color;
    darken(amount?: number): Color;
    brighten(amount?: number): Color;
    hex(): string;
    rgb(): [number, number, number];
    rgba(): [number, number, number, number];
    set(modechan: string, val: number): Color;
  }

  interface Cubehelix {
    start(s: number): Cubehelix;
    rotations(r: number): Cubehelix;
    gamma(g: number): Cubehelix;
    lightness(l: number[]): Cubehelix;
    scale(): Scale;
  }

  interface Scale {
    (t: number): string;
    domain(d: number[]): Scale;
    mode(mode: string): Scale;
  }
}