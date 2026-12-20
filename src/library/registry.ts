import type {ActName} from '../engine/chars/rig';
import type {Expr, ReactionFx} from '../engine/chars/charparts';
import posesIndex from '../../library/poses/index.json';
import exprsIndex from '../../library/expressions/index.json';

export type {ActName, Expr, ReactionFx};
export type PoseEntry = {id: string; file: string; base_act: ActName; energy: string; description: string};
export type ExprEntry = {id: string; file: string; base_expr: Expr; reaction_fx: ReactionFx; description: string};

export const POSE_LIST: PoseEntry[] = posesIndex.poses as PoseEntry[];
export const EXPR_LIST: ExprEntry[] = exprsIndex.expressions as ExprEntry[];

const POSE_BY_ID = new Map(POSE_LIST.map((p) => [p.id, p]));
const EXPR_BY_ID = new Map(EXPR_LIST.map((e) => [e.id, e]));

export function getPoseSpec(id: string): PoseEntry | undefined {
  return POSE_BY_ID.get(id);
}

export function getExprSpec(id: string): ExprEntry | undefined {
  return EXPR_BY_ID.get(id);
}

/** Resolves any library expression ID (all 24) to a live engine Expr + ReactionFx pair. */
export function resolveExpr(id: string): {expr: Expr; fx: ReactionFx} {
  const entry = EXPR_BY_ID.get(id);
  if (!entry) return {expr: 'neutral', fx: 'none'};
  return {expr: (id as Expr) || entry.base_expr, fx: entry.reaction_fx ?? 'none'};
}
