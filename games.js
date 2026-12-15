// ゲーム一覧のデータ。ゲームを増やすときは、下の配列に1件ずつ追加します。
// path: ゲームのフォルダ(index.html があるフォルダ) / color: カードの色 / added: 追加日(YYYY-MM-DD)
window.GAMES = [
  {
    id: 'ekimei-shiritori',
    title: '駅名しりとり',
    desc: 'JRの駅名でしりとり。COMとの対戦、COM同士の観戦、入れ替えルールなどの設定があります。',
    path: 'games/ekimei-shiritori/',
    emoji: '🚉',
    color: '#1b8a5a',
    tags: ['言葉', '1人用'],
    added: '2026-12-15'
  },
  {
    id: 'daifugou',
    title: 'ローカルルール大富豪',
    desc: '40個以上のローカルルールが含まれている大富豪。',
    path: 'games/daifugou/',
    emoji: '🃏',
    color: '#1b8a5a',
    tags: ['カードゲーム', '1人用'],
    added: '2026-12-15'
  }
  // 追加例:
  // { id: 'my-game', title: 'ゲーム名', desc: '説明文', path: 'games/my-game/', emoji: '🎮', color: '#3a54d4', tags: ['カード'], added: '2026-12-20' },
];
