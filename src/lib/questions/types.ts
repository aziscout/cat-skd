export type ShapeType =
  | 'circle'
  | 'square'
  | 'triangle'
  | 'diamond'
  | 'pentagon'
  | 'hexagon'
  | 'star'
  | 'arrow'
  | 'cross'
  | 'line'
  | 'arc'
  | 'ring'
  | 'dot'
  | 'rect'
  | 'lshape';

export type FillStyle = 'none' | 'solid' | 'striped' | 'muted' | 'accent';

export interface FiguralShape {
  type: ShapeType;
  /** Center X in 0..100 SVG coordinate space */
  x?: number;
  /** Center Y in 0..100 SVG coordinate space */
  y?: number;
  /** Size / radius scale (default ~28) */
  size?: number;
  /** Rotation in degrees clockwise */
  rotation?: number;
  /** Fill style */
  fill?: FillStyle;
  /** Stroke width */
  strokeWidth?: number;
  /** Optional custom stroke color token: 'light' | 'accent' | 'amber' | 'rose' */
  color?: 'light' | 'accent' | 'amber' | 'rose';
}

export interface FiguralCell {
  shapes: FiguralShape[];
  /** Optional grid divider lines inside the cell */
  grid?: '2x2' | 'diag' | 'cross';
  /** Optional small caption/corner marker */
  badge?: string;
}

export interface FiguralQuestionData {
  kind: 'serial' | 'analogy' | 'matrix';
  /**
   * - serial: 4 sequential panels (the 5th is rendered as '?')
   * - analogy: 3 panels [A, B, C] (rendered as A -> B :: C -> ?)
   * - matrix: 8 panels for 3x3 grid (bottom-right cell 9 is rendered as '?')
   */
  panels: FiguralCell[];
}

export interface QuestionOptionSeed {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
  score: number;
  figure?: FiguralCell;
}

export interface QuestionSeed {
  number: number;
  category: 'TWK' | 'TIU' | 'TKP';
  subCategory: string;
  text: string;
  figureData?: FiguralQuestionData;
  options: QuestionOptionSeed[];
  correctAnswer?: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation: string;
}
