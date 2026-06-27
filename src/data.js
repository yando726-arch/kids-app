export const learningData = [
  // どうぶつ (Animals)
  { id: 1, image: '🐶', word: 'いぬ', options: ['いぬ', 'ねこ'], color: 'pink' },
  { id: 2, image: '🐱', word: 'ねこ', options: ['くま', 'ねこ'], color: 'blue' },
  { id: 3, image: '🐘', word: 'ぞう', options: ['とら', 'ぞう'], color: 'green' },
  { id: 4, image: '🦁', word: 'らいおん', options: ['らいおん', 'ぱんだ'], color: 'yellow' },
  { id: 5, image: '🐼', word: 'ぱんだ', options: ['ぱんだ', 'こあら'], color: 'pink' },
  { id: 6, image: '🐰', word: 'うさぎ', options: ['きつね', 'うさぎ'], color: 'blue' },
  { id: 7, image: '🐷', word: 'ぶた', options: ['ぶた', 'うし'], color: 'green' },
  { id: 8, image: '🐮', word: 'うし', options: ['うま', 'うし'], color: 'yellow' },
  { id: 9, image: '🐒', word: 'さる', options: ['さる', 'ごりら'], color: 'pink' },
  { id: 10, image: '🐸', word: 'かえる', options: ['かえる', 'へび'], color: 'green' },

  // たべもの (Food / Fruits)
  { id: 11, image: '🍎', word: 'りんご', options: ['ばなな', 'りんご'], color: 'pink' },
  { id: 12, image: '🍌', word: 'ばなな', options: ['ばなな', 'めろん'], color: 'yellow' },
  { id: 13, image: '🍓', word: 'いちご', options: ['いちご', 'すいか'], color: 'pink' },
  { id: 14, image: '🍇', word: 'ぶどう', options: ['みかん', 'ぶどう'], color: 'blue' },
  { id: 15, image: '🍉', word: 'すいか', options: ['すいか', 'もも'], color: 'green' },
  { id: 16, image: '🍊', word: 'みかん', options: ['れもん', 'みかん'], color: 'yellow' },
  { id: 17, image: '🍙', word: 'おにぎり', options: ['おにぎり', 'ぱん'], color: 'blue' },
  { id: 18, image: '🍞', word: 'ぱん', options: ['ごはん', 'ぱん'], color: 'yellow' },
  { id: 19, image: '🍔', word: 'はんばーがー', options: ['はんばーがー', 'ぴざ'], color: 'pink' },
  { id: 20, image: '🍦', word: 'あいす', options: ['あいす', 'けーき'], color: 'blue' },

  // のりもの (Vehicles)
  { id: 21, image: '🚗', word: 'くるま', options: ['くるま', 'でんしゃ'], color: 'yellow' },
  { id: 22, image: '🚃', word: 'でんしゃ', options: ['ばす', 'でんしゃ'], color: 'green' },
  { id: 23, image: '🚌', word: 'ばす', options: ['ばす', 'たくしー'], color: 'blue' },
  { id: 24, image: '🚓', word: 'ぱとかー', options: ['ぱとかー', 'きゅうきゅうしゃ'], color: 'blue' },
  { id: 25, image: '🚒', word: 'しょうぼうしゃ', options: ['しょうぼうしゃ', 'ぱとかー'], color: 'pink' },
  { id: 26, image: '🚑', word: 'きゅうきゅうしゃ', options: ['きゅうきゅうしゃ', 'ひこうき'], color: 'green' },
  { id: 27, image: '✈️', word: 'ひこうき', options: ['ふね', 'ひこうき'], color: 'blue' },
  { id: 28, image: '🛳️', word: 'ふね', options: ['ふね', 'よっと'], color: 'yellow' },
  { id: 29, image: '🚲', word: 'じてんしゃ', options: ['ばいく', 'じてんしゃ'], color: 'green' },
  { id: 30, image: '🚀', word: 'ろけっと', options: ['ろけっと', 'ひこうき'], color: 'blue' },

  // にちじょう (Everyday Items & Nature)
  { id: 31, image: '☀️', word: 'たいよう', options: ['つき', 'たいよう'], color: 'yellow' },
  { id: 32, image: '🌙', word: 'つき', options: ['ほし', 'つき'], color: 'yellow' },
  { id: 33, image: '⭐', word: 'ほし', options: ['ほし', 'たいよう'], color: 'yellow' },
  { id: 34, image: '☁️', word: 'くも', options: ['ゆき', 'くも'], color: 'blue' },
  { id: 35, image: '☂️', word: 'かさ', options: ['かさ', 'ながぐつ'], color: 'pink' },
  { id: 36, image: '🌷', word: 'はな', options: ['き', 'はな'], color: 'pink' },
  { id: 37, image: '🌲', word: 'き', options: ['はな', 'き'], color: 'green' },
  { id: 38, image: '🎩', word: 'ぼうし', options: ['ぼうし', 'めがね'], color: 'blue' },
  { id: 39, image: '👓', word: 'めがね', options: ['とけい', 'めがね'], color: 'blue' },
  { id: 40, image: '⌚', word: 'とけい', options: ['とけい', 'ぼうし'], color: 'yellow' }
];

// Fisher-Yates Shuffle
export const getShuffledData = () => {
  const array = [...learningData];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};
