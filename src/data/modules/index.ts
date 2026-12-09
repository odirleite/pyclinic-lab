import type { ModuleData } from '../../types';
import { MODULES_M0_M1 } from './m0_m1';
import { MODULES_M2_M3 } from './m2_m3';
import { MODULES_M4_M5 } from './m4_m5';
import { MODULES_M6_M7 } from './m6_m7';

export const MODULES: ModuleData[] = [
  ...MODULES_M0_M1,
  ...MODULES_M2_M3,
  ...MODULES_M4_M5,
  ...MODULES_M6_M7,
];

export const TOTAL_EXERCISES = MODULES.reduce((acc, mod) => acc + mod.exercises.length, 0);
