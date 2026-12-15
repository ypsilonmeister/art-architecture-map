// 英語版（i18n）の文字列定義と純関数群（DOM / three.js 非依存）

export const LANGS = ['ja', 'en'];
export const STORAGE_KEY = 'art-architecture-map:lang';
export const EN_GUIDE_CHARS_PER_SEC = 16;

export const STRINGS = {
  ja: {
    docTitle: '様式と人の関連地図',
    metaDescription: '人物は師弟で、作品と技法は様式を経由してつながる。ピラミッドから現代まで、絵画・建築・土木の4500年をたどる3D関連地図。',
    siteTitle: '様式と人の関連地図',
    guideBtn: 'ガイド',
    aboutBtnLabel: 'この地図について',
    aboutBtnCompact: '説明',
    langSwitchAria: 'JA/EN: Switch to English',
    playText: ' 再生',
    pauseText: ' 停止',
    playAria: '再生',
    pauseAria: '停止',
    timeSliderAria: '表示する時期',
    settingsBtn: '表示設定',
    modeLabel: 'モード:',
    modeScience: '歴史（年代順）',
    modeProject: 'プロジェクト史（取り込み順）',
    typeFilterLabel: '種別フィルタ:',
    typeFilterAll: 'すべて',
    typeMentorship: '師弟',
    typeCreated: '制作',
    typeInvented: '発明',
    typeEstablished: '確立',
    typeBelongs: '帰属',
    typeLineage: '系譜',
    typeRealized: '実現',
    typeEnabled: '可能にした',
    searchPlaceholder: 'ノード検索（名前・ID）',
    searchAria: 'ノード検索',
    epochOffLabel: 'エポックダイアログを表示しない',
    countLabel: (shown, total) => `ノード ${shown} / ${total}`,
    overviewBtn: '全体へ戻る',
    guideError: 'ガイドのデータが地図と一致しません',
    introAria: '導入',
    introCopy: '人は師弟で、作品は様式でつながる。',
    introSub: '失われた技法は、線の断絶で見える。',
    introStartBtn: 'コンクリートの弧を見る',
    introExploreBtn: '自由に探索',
    guidePanelAria: 'ストーリーガイド',
    guideStoriesAria: 'ストーリー選択',
    guidePrev: '前へ',
    guidePause: '一時停止',
    guideResume: '再開',
    guideNext: '次へ',
    guideExit: '終了',
    guideAnnounce: (step, total, type, nameA, nameB) => `${step} / ${total}、${type}、${nameA}と${nameB}`,
    guideBasis: (basis) => `根拠: ${basis}`,
    detailDefaultTitle: 'ノードを選んでください',
    detailDefaultBody: '球をクリックすると詳細が出ます。ドラッグで回転、ホイールで拡大縮小。',
    closeBtn: '閉じる',
    detailFieldLine: (field, group) => `分野: ${field}（${group}）`,
    detailYearLine: (yearLabel, conf) => (conf ? `年: ${yearLabel}（${conf}）` : `年: ${yearLabel}`),
    detailSourceLine: (source, id) => `出所: ${source} / ID: ${id}`,
    detailRelHeading: (hasRel) => (hasRel ? '関係 ' : '関係 なし'),
    detailRelItem: (type, name, basis) => (basis ? `${type} — ${name}（${basis}）` : `${type} — ${name}`),
    wikiLoading: 'Wikipediaを検索中…',
    wikiRead: 'Wikipediaで読む',
    wikiNotFound: 'Wikipediaでは見つかりませんでした',
    wikiError: 'Wikipediaの要約を取得できませんでした',
    wikiSearchLink: (name) => `Wikipediaで『${name}』を検索`,
    aboutBody1: '絵画・建築・土木の人物・作品・技法・様式をノードに、関係をエッジに結んだ 3D 関連地図です。人物と人物は記録のある師弟だけを直接つなぎ、それ以外は様式を経由します。',
    aboutBody2Html: 'エッジは関係の種別ごとに描き分けています：<strong>師弟</strong>（黄・太線）／<strong>制作</strong>（白）／<strong>発明</strong>（青緑）／<strong>確立</strong>（桃）／<strong>帰属</strong>（紫・破線）／<strong>系譜</strong>（青）／<strong>実現</strong>（橙）／<strong>可能にした</strong>（緑・破線）。',
    aboutNote1: 'エッジは関係の年に到達し、かつ両端のノードが出現した後に表示されます。人物は生年、作品は完成年、技法は発明・実用化の年、様式は始まりの年で現れます。「推定」の年は文献照合前の候補です。',
    aboutNote2: '操作: 球をクリックすると詳細が出ます。ドラッグで回転、ホイールで拡大縮小、球をドラッグして離すとバネで戻ります。',
    epochContinue: 'つづける',
    stepLabel0: '（まだ何もない）',
    stepLabel1: 'W-253 数学の棚卸し',
    stepLabel2: 'W-254 物理の棚卸し',
    stepLabel3: 'W-255 橋とプロジェクト内部の数',
    stepLabel4: 'W-256 化学の棚卸し',
  },
  en: {
    docTitle: 'Map of Styles and People',
    metaDescription: 'People connect through mentorship; works and techniques connect through styles. A 3D map of 4,500 years of painting, architecture, and civil engineering.',
    siteTitle: 'Map of Styles and People',
    guideBtn: 'Guide',
    aboutBtnLabel: 'About this map',
    aboutBtnCompact: 'About',
    langSwitchAria: 'JA/EN: 日本語に切り替え',
    playText: ' Play',
    pauseText: ' Pause',
    playAria: 'Play',
    pauseAria: 'Pause',
    timeSliderAria: 'Timeline position',
    settingsBtn: 'Display settings',
    modeLabel: 'Mode:',
    modeScience: 'History (by year)',
    modeProject: 'Project History (by intake step)',
    typeFilterLabel: 'Relation filter:',
    typeFilterAll: 'All',
    typeMentorship: 'Mentorship',
    typeCreated: 'Created',
    typeInvented: 'Invented',
    typeEstablished: 'Established',
    typeBelongs: 'Belongs to',
    typeLineage: 'Lineage',
    typeRealized: 'Realized in',
    typeEnabled: 'Enabled',
    searchPlaceholder: 'Search nodes (name or ID)',
    searchAria: 'Search nodes',
    epochOffLabel: 'Hide epoch cards',
    countLabel: (shown, total) => `Nodes: ${shown} / ${total}`,
    overviewBtn: 'Reset view',
    guideError: 'Guide data does not match the map',
    introAria: 'Introduction',
    introCopy: 'People connect through mentorship; works through styles.',
    introSub: 'Lost techniques show up as broken lines.',
    introStartBtn: 'Watch the concrete arc',
    introExploreBtn: 'Explore freely',
    guidePanelAria: 'Story guide',
    guideStoriesAria: 'Select a story',
    guidePrev: 'Prev',
    guidePause: 'Pause',
    guideResume: 'Resume',
    guideNext: 'Next',
    guideExit: 'Exit',
    guideAnnounce: (step, total, type, nameA, nameB) => `Step ${step} of ${total}: ${type} between ${nameA} and ${nameB}`,
    guideBasis: (basis) => `Basis: ${basis}`,
    detailDefaultTitle: 'Select a node',
    detailDefaultBody: 'Click a sphere to view details. Drag to rotate, scroll to zoom.',
    closeBtn: 'Close',
    detailFieldLine: (field, group) => `Field: ${field} (${group})`,
    detailYearLine: (yearLabel, conf) => (conf ? `Year: ${yearLabel} (${conf})` : `Year: ${yearLabel}`),
    detailSourceLine: (source, id) => `Source: ${source} / ID: ${id}`,
    detailRelHeading: (hasRel) => (hasRel ? 'Relations' : 'Relations: none'),
    detailRelItem: (type, name, basis) => (basis ? `${type} — ${name} (${basis})` : `${type} — ${name}`),
    wikiLoading: 'Searching Wikipedia…',
    wikiRead: 'Read on Wikipedia',
    wikiNotFound: 'No Wikipedia article found',
    wikiError: 'Could not load Wikipedia summary',
    wikiSearchLink: (name) => `Search Wikipedia for "${name}"`,
    aboutBody1: 'A 3D map of people, works, techniques, and styles across painting, architecture, and civil engineering. People connect directly only through documented mentorship; everything else connects through styles.',
    aboutBody2Html: 'Edges are styled by relation type: <strong>Mentorship</strong> (yellow, thick) / <strong>Created</strong> (white) / <strong>Invented</strong> (teal) / <strong>Established</strong> (pink) / <strong>Belongs to</strong> (purple, dashed) / <strong>Lineage</strong> (blue) / <strong>Realized in</strong> (orange) / <strong>Enabled</strong> (green, dashed).',
    aboutNote1: 'An edge appears once its year is reached and both endpoint nodes have appeared. People appear by birth year, works by completion, techniques by invention or adoption, and styles by their beginning. Years marked "Estimated" are preliminary.',
    aboutNote2: 'Controls: Click a sphere for details. Drag to rotate, scroll to zoom, and drag-and-release a sphere to see it spring back.',
    epochContinue: 'Continue',
    stepLabel0: '(Empty)',
    stepLabel1: 'W-253 Math catalog',
    stepLabel2: 'W-254 Physics catalog',
    stepLabel3: 'W-255 Bridges & project numbers',
    stepLabel4: 'W-256 Chemistry catalog',
  },
};

const TYPE_LABELS = {
  '師弟': { ja: '師弟', en: 'Mentorship' },
  '制作': { ja: '制作', en: 'Created' },
  '発明': { ja: '発明', en: 'Invented' },
  '確立': { ja: '確立', en: 'Established' },
  '帰属': { ja: '帰属', en: 'Belongs to' },
  '系譜': { ja: '系譜', en: 'Lineage' },
  '実現': { ja: '実現', en: 'Realized in' },
  '可能にした': { ja: '可能にした', en: 'Enabled' },
};

const GROUP_LABELS = {
  '数学': { ja: '数学', en: 'Math' },
  '物理': { ja: '物理', en: 'Physics' },
  '化学': { ja: '化学', en: 'Chemistry' },
  'プロジェクト': { ja: 'プロジェクト', en: 'Project' },
  'ハブ': { ja: 'ハブ', en: 'Hub' },
  '数秘術': { ja: '数秘術', en: 'Numerology' },
  '計測・実験': { ja: '計測・実験', en: 'Measurement & Experiment' },
  '技術': { ja: '技術', en: 'Technology' },
  '建築': { ja: '建築', en: 'Architecture' },
  '土木': { ja: '土木', en: 'Civil Engineering' },
  '絵画': { ja: '絵画', en: 'Painting' },
};

const CONF_LABELS = {
  '確実': { ja: '確実', en: 'Verified' },
  '確定': { ja: '確定', en: 'Verified' },
  '推定': { ja: '推定', en: 'Estimated' },
  'プロジェクト': { ja: 'プロジェクト', en: 'Project' },
  '表示用ハブ': { ja: '表示用ハブ', en: 'Display hub' },
};

function assertLang(lang) {
  if (!Object.hasOwn(STRINGS, lang)) {
    throw new Error(`Unknown language: ${String(lang)}`);
  }
}

export function pickLang({ saved, browser } = {}) {
  if (saved === 'ja' || saved === 'en') return saved;
  if (typeof browser === 'string' && /^en(?:-|$)/i.test(browser.trim())) return 'en';
  return 'ja';
}

export function t(lang, key, ...args) {
  assertLang(lang);
  const table = STRINGS[lang];
  if (!Object.hasOwn(table, key)) {
    throw new Error(`Unknown i18n key: ${String(key)}`);
  }
  const val = table[key];
  return typeof val === 'function' ? val(...args) : val;
}

export function typeLabel(lang, type) {
  assertLang(lang);
  if (!Object.hasOwn(TYPE_LABELS, type)) {
    throw new Error(`Unknown edge type: ${String(type)}`);
  }
  return TYPE_LABELS[type][lang];
}

export function groupLabel(lang, group) {
  assertLang(lang);
  if (!Object.hasOwn(GROUP_LABELS, group)) {
    throw new Error(`Unknown group: ${String(group)}`);
  }
  return GROUP_LABELS[group][lang];
}

export function confLabel(lang, conf) {
  assertLang(lang);
  if (!Object.hasOwn(CONF_LABELS, conf)) {
    throw new Error(`Unknown yearConf: ${String(conf)}`);
  }
  return CONF_LABELS[conf][lang];
}

export function sourceLabel(lang, source) {
  assertLang(lang);
  if (source === null || source === undefined || source === '') return '';
  const s = String(source);
  if (lang === 'ja') return s;
  return s.replace(/(\d{4}-\d{2}-\d{2})補遺/g, '$1 addendum');
}

export function nodeText(lang, n) {
  assertLang(lang);
  if (!n) {
    return { name: '', desc: '', field: '', epoch: null, nobel: null, source: '', wiki: null };
  }
  if (lang === 'ja') {
    return {
      name: n.name ?? n.id ?? '',
      desc: n.desc ?? '',
      field: n.field ?? '',
      epoch: n.epoch || null,
      nobel: n.nobel || null,
      source: sourceLabel('ja', n.source),
      wiki: n.wiki || null,
    };
  }
  return {
    name: n.name_en || n.id || '',
    desc: n.desc_en || '',
    field: n.field_en || '',
    epoch: n.epoch_en || null,
    nobel: n.nobel_en || null,
    source: sourceLabel('en', n.source),
    wiki: n.wiki_en || null,
  };
}

export function edgeBasis(lang, e) {
  assertLang(lang);
  if (!e) return '';
  if (lang === 'ja') return e.basis || '';
  return e.basis_en || '';
}

export function localizeStories(stories, lang) {
  assertLang(lang);
  if (lang === 'ja') {
    return stories.map(s => ({ ...s }));
  }
  return stories.map(s => ({
    ...s,
    title: s.title_en,
    text: s.text_en,
    charsPerSec: EN_GUIDE_CHARS_PER_SEC,
  }));
}
