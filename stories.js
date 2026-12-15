// ストーリー定義と実データとの照合。DOM と three.js に依存しない。
import { EDGE_STYLES } from './map_style.js';

export const STORIES = [
  {
    id: 'S1',
    title: '失われたコンクリート',
    title_en: 'The lost concrete',
    nodeIds: ['ROMAN_CONCRETE', 'PANTHEON', 'ROMAN_IMPERIAL_ARCH'],
    edgeTypes: ['実現', '帰属'],
    text: [
      'ローマのコンクリートは、型枠に流し込んで曲面の天井まで作れる材料だった。',
      '西暦125年、その頂点としてパンテオンの直径43mのドームが架けられた。',
      'だが帝国の衰退とともに製法は失われ、再発見まで1600年待つことになる。',
    ],
    text_en: [
      'Roman concrete could be poured into formwork to build even curved ceilings.',
      'In 125 CE its peak was reached with the Pantheon, a dome 43 metres across.',
      'But the recipe was lost as the empire declined, and it would wait 1,600 years to be rediscovered.',
    ],
    focus: [[0], [1, 2]],
  },
  {
    id: 'S2',
    title: 'ゴシックの誕生',
    title_en: 'The birth of Gothic',
    nodeIds: ['RIB_VAULT', 'SAINT_DENIS_CHOIR', 'GOTHIC', 'CHARTRES_CATHEDRAL'],
    edgeTypes: ['実現', '帰属', '帰属'],
    text: [
      '交差する石のリブで天井の荷重を柱へ集めると、壁を薄くできる。',
      '1144年、サン＝ドニの内陣でその工夫が大きなステンドグラスの窓を開いた。',
      'やがてシャルトルでは飛び梁が最初から設計に組み込まれ、壁は光の膜になった。',
    ],
    text_en: [
      'Gathering the ceiling load onto piers with crossing stone ribs lets the walls grow thin.',
      'In 1144, at the choir of Saint-Denis, that device opened great windows of stained glass.',
      'At Chartres the flying buttress was part of the design from the start, and walls became membranes of light.',
    ],
    focus: [[0], [1], [2]],
  },
  {
    id: 'S3',
    title: '絵が窓になった日',
    title_en: 'The day the picture became a window',
    nodeIds: ['BRUNELLESCHI', 'LINEAR_PERSPECTIVE', 'HOLY_TRINITY_MASACCIO', 'RENAISSANCE_PAINTING'],
    edgeTypes: ['発明', '実現', '帰属'],
    text: [
      'ブルネレスキは板に穴をあけ、鏡越しに洗礼堂を覗かせて見せた。描いた絵と本物がぴたりと重なった。',
      '平行線が一つの消失点に集まる作図法――線遠近法である。',
      'マザッチョはそれを壁画に応用し、絵の中に礼拝堂の奥行きが現れた。',
    ],
    text_en: [
      'Brunelleschi bored a hole in a panel and showed the Baptistery through it, in a mirror: the painted image and the real thing coincided exactly.',
      'The construction in which parallel lines converge on a single vanishing point — linear perspective.',
      'Masaccio applied it in fresco, and the depth of a chapel appeared inside a picture.',
    ],
    focus: [[0], [1], [2]],
  },
];

export function findEdgesBetween(edges, a, b) {
  return edges.filter(e => (e.s === a && e.t === b) || (e.s === b && e.t === a));
}

export function validateStories(stories, data) {
  const errors = [];
  if (!Array.isArray(stories) || stories.length === 0) {
    errors.push('stories must be a non-empty array');
    return errors;
  }
  const nodes = Array.isArray(data?.nodes) ? data.nodes : [];
  const edges = Array.isArray(data?.edges) ? data.edges : [];
  const nodeIdsSet = new Set(nodes.map(n => n.id));
  const seenIds = new Set();

  for (let si = 0; si < stories.length; si++) {
    const s = stories[si];
    const tag = s?.id ? `story ${s.id}` : `story[${si}]`;
    if (!s || typeof s !== 'object') {
      errors.push(`${tag}: invalid story object`);
      continue;
    }
    if (typeof s.id !== 'string' || s.id.trim() === '') {
      errors.push(`${tag}: empty id`);
    } else if (seenIds.has(s.id)) {
      errors.push(`${tag}: duplicate id`);
    } else {
      seenIds.add(s.id);
    }

    if (typeof s.title !== 'string' || s.title.trim() === '') {
      errors.push(`${tag}: empty title`);
    }
    if (s.title_en !== undefined && (typeof s.title_en !== 'string' || s.title_en.trim() === '')) {
      errors.push(`${tag}: empty title_en`);
    }

    if (!Array.isArray(s.text) || s.text.length < 2 || s.text.length > 3) {
      errors.push(`${tag}: text must have 2 to 3 sentences`);
    } else {
      for (let i = 0; i < s.text.length; i++) {
        if (typeof s.text[i] !== 'string' || s.text[i].trim() === '') {
          errors.push(`${tag}: text[${i}] is empty`);
        }
      }
    }

    if (s.text_en !== undefined) {
      if (!Array.isArray(s.text_en) || (Array.isArray(s.text) && s.text_en.length !== s.text.length)) {
        errors.push(`${tag}: text_en must match text length`);
      } else {
        for (let i = 0; i < s.text_en.length; i++) {
          if (typeof s.text_en[i] !== 'string' || s.text_en[i].trim() === '') {
            errors.push(`${tag}: text_en[${i}] is empty`);
          }
        }
      }
    }

    if (!Array.isArray(s.nodeIds) || s.nodeIds.length < 2) {
      errors.push(`${tag}: nodeIds must have at least 2 nodes`);
      continue;
    }

    const expectedSteps = s.nodeIds.length - 1;
    if (!Array.isArray(s.edgeTypes) || s.edgeTypes.length !== expectedSteps) {
      errors.push(`${tag}: edgeTypes length must be ${expectedSteps}`);
    }
    if (!Array.isArray(s.focus) || s.focus.length !== expectedSteps) {
      errors.push(`${tag}: focus length must be ${expectedSteps}`);
    } else if (Array.isArray(s.text)) {
      for (let i = 0; i < s.focus.length; i++) {
        const f = s.focus[i];
        if (!Array.isArray(f) || f.length === 0) {
          errors.push(`${tag}: focus[${i}] must be a non-empty array`);
          continue;
        }
        for (const idx of f) {
          if (!Number.isInteger(idx) || idx < 0 || idx >= s.text.length) {
            errors.push(`${tag}: focus[${i}] index ${idx} out of range`);
          }
        }
      }
    }

    for (const id of s.nodeIds) {
      if (!nodeIdsSet.has(id)) {
        errors.push(`${tag}: node ${id} not found in data`);
      }
    }

    for (let i = 0; i < expectedSteps; i++) {
      const a = s.nodeIds[i];
      const b = s.nodeIds[i + 1];
      const expectedType = Array.isArray(s.edgeTypes) ? s.edgeTypes[i] : undefined;

      if (expectedType !== undefined && !Object.hasOwn(EDGE_STYLES, expectedType)) {
        errors.push(`${tag}: edge ${a}-${b} expected type "${expectedType}" is not in EDGE_STYLES`);
      }

      const matched = findEdgesBetween(edges, a, b);
      if (matched.length === 0) {
        errors.push(`${tag}: edge ${a}-${b} not found in data`);
      } else if (matched.length > 1) {
        errors.push(`${tag}: edge ${a}-${b} has ${matched.length} edges in data (expected 1)`);
      } else {
        const actualType = matched[0].type;
        if (!Object.hasOwn(EDGE_STYLES, actualType)) {
          errors.push(`${tag}: edge ${a}-${b} actual type "${actualType}" is not in EDGE_STYLES`);
        }
        if (expectedType !== undefined && actualType !== expectedType) {
          errors.push(`${tag}: edge ${a}-${b} type mismatch (expected "${expectedType}", actual "${actualType}")`);
        }
      }
    }
  }

  return errors;
}
