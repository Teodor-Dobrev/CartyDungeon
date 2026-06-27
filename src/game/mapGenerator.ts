import { ACTS } from './constants';
import type { ActMap, MapNode, NodeType } from './types';
import { choice, range, weightedChoice } from './utils';
import { BOSSES } from './enemies';

const lanesForDepth = (depth: number) => (depth === 19 ? 1 : depth === 18 ? 3 : 4 + (depth % 2));

function nodeType(depth: number): NodeType {
  if (depth === 19) return 'boss';
  if (depth === 18) return 'rest';
  if (depth === 0) return 'battle';
  if (depth % 6 === 5) return 'treasure';
  if (depth % 7 === 4) return 'shop';
  return weightedChoice<NodeType>({ battle: 58, elite: 13, rest: 9, shop: 7, event: 10, treasure: 3, boss: 0 });
}

export function generateActMap(act: number): ActMap {
  const theme = ACTS[act - 1]?.theme ?? 'Unknown Reach';
  const bossPool = BOSSES.filter((boss) => boss.act === act || (act === 4 && boss.act >= 3));
  const boss = choice(bossPool.length ? bossPool : BOSSES);
  const nodes: MapNode[] = [];
  range(20).forEach((depth) => {
    const lanes = lanesForDepth(depth);
    range(lanes).forEach((lane) => {
      nodes.push({ id: `a${act}-d${depth}-l${lane}`, act, depth, lane, type: nodeType(depth), next: [], available: depth === 0 });
    });
  });
  for (const node of nodes) {
    const nextDepth = node.depth + 1;
    if (nextDepth >= 20) continue;
    const nextNodes = nodes.filter((n) => n.depth === nextDepth);
    const offsets = [-1, 0, 1].sort(() => Math.random() - 0.5);
    node.next = offsets
      .map((offset) => {
        const lane = Math.max(0, Math.min(nextNodes.length - 1, node.lane + offset));
        return nextNodes[lane]?.id;
      })
      .filter(Boolean)
      .filter((id, index, arr) => arr.indexOf(id) === index);
    if (!node.next.length && nextNodes[0]) node.next = [nextNodes[0].id];
  }
  return { act, theme, nodes, bossId: boss.id };
}

export function generateMaps() {
  return [1, 2, 3, 4].map(generateActMap);
}

export function markVisited(map: ActMap, nodeId: string) {
  const nodes = map.nodes.map((node) => {
    if (node.id === nodeId) return { ...node, visited: true, available: false };
    if (map.nodes.find((n) => n.id === nodeId)?.next.includes(node.id)) return { ...node, available: true };
    return { ...node, available: false };
  });
  return { ...map, nodes };
}
