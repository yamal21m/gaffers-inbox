// 시나리오 레지스트리 — 오프라인 번들 3종
import { SCENARIO_A } from './scenario-a.js';
import { SCENARIO_B } from './scenario-b.js';
import { SCENARIO_C } from './scenario-c.js';

export const SCENARIOS = { A: SCENARIO_A, B: SCENARIO_B, C: SCENARIO_C };
export const SCENARIO_ORDER = ['A', 'B', 'C'];
export const SCENARIO_META = [
  { id: 'A', title: SCENARIO_A.title, tagline: SCENARIO_A.tagline },
  { id: 'B', title: SCENARIO_B.title, tagline: SCENARIO_B.tagline },
  { id: 'C', title: SCENARIO_C.title, tagline: SCENARIO_C.tagline }
];
