// ストーリー定義と実データとの照合。DOM と three.js に依存しない。
export { findEdgesBetween, validateStories } from './engine/stories_lib.js';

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

