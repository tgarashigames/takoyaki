/* 相手3人の見た目・性格・せりふ。moves は最初に必ず出す順、pool はそのあとの出し方 */
import { flowerCloth, madamCloth, granCloth, sleeve, handBag } from './shop.js';
const PI = Math.PI, base = { side: 1, x: 1.12, turn: 1.0, yaw: -1.0 };
export const RIVALS = [
  { name: 'ヨシエさん', sub: 'ご近所さん（58）', trait: 'すぐ財布を出す', col: '#12a59a', wallet: '#ff5d8f',
    moves: ['heave', 'wallet', 'heave', 'wallet'], pool: ['heave', 'wallet', 'heave'], talk: [.9, 1.5], tell: .78, wal: 1.5, pow: 1, gain: 1.08, fin: 'wall', voice: 420,
    say: ['ええのええの！', 'うちが誘ったんやし！', '細かいのあるから！', 'こないだのお返し！', 'ポイントたまるねん！'], shout: ['ここはァァ！', '私がァァァ！', 'はらうゥゥ！'], end: 'とっといて〜！', win: 'ごちそうさせてな〜',
    look: { ...base, skin: '#ffd9bd', map: () => flowerCloth(PI - 1.0), sleeve: () => sleeve('#12a59a', '#ffd9bd', ['#ff8fc0', '#fff3d0', '#ffd23a']), hair: '#c4562c', style: 'tower', shoe: '#7a2436', glasses: '#c2255c', pearl: 1, bag: () => handBag('#7a2436'), fat: 1.06, face: { lip: '#e0286a', shadow: '#b98cff', brow: '#7a2f18' } } },
  { name: 'レイコさん', sub: '社長夫人（61）', trait: '力むフリでだます', col: '#7a4ad8', wallet: '#1c1020',
    moves: ['fake', 'heave', 'wallet', 'fake'], pool: ['heave', 'fake', 'wallet', 'heave', 'fake'], talk: [.6, 1.2], tell: .62, wal: 1.2, pow: 1.1, gain: 1, fin: 'plant', voice: 480,
    say: ['うちの人の会社やから！', '経費やから！', '小銭は持たへんの！', '若い子は黙っとき！'], shout: ['ブラックゥゥ！', 'カードでェェ！', '一括ゥゥゥ！'], end: '領収書ちょうだい…', win: '一括でお願い',
    look: { ...base, h: 1.16, fat: .78, headS: .98, skin: '#ffe2cc', map: () => madamCloth(PI - 1.0), sleeve: () => sleeve('#5a2fb0', '#ffe2cc', ['#ffd23a', '#7a4ad8']), hair: '#f0c04a', style: 'hat', hat: '#5a2fb0', fur: '#fff4e2', shoe: '#ffd23a', bag: () => handBag('#e8a81c'), face: { lip: '#c4102c', shadow: '#8a5cff', brow: '#8a5a14', mole: -58 } } },
  { name: 'トメさん', sub: '義理の母（88）', trait: '最強。すぐ逃げる', col: '#e8112d', wallet: '#e8a81c',
    moves: ['toilet', 'heave', 'wallet', 'fake'], pool: ['heave', 'toilet', 'fake', 'wallet', 'heave', 'toilet'], talk: [.5, 1.0], tell: .5, wal: 1.0, pow: 1.5, gain: .84, fin: 'pin', voice: 560,
    say: ['年寄りに恥かかすんか！', '年金出たとこや！', 'まだまだ現役や！', 'あんたは座っとき！'], shout: ['ぬぅぅぅん！', 'ほぁぁぁぁ！', '嫁ェェェェ！'], end: 'お年玉や〜！', win: '百年早いわ',
    look: { ...base, h: .66, fat: .84, headS: .9, skin: '#f7cfa8', map: () => granCloth(PI - 1.0), sleeve: () => sleeve('#fffdf6', '#f7cfa8'), hair: '#d9d6e4', style: 'bun', shoe: '#6b3420', bag: () => handBag('#5b8a4a'), face: { lip: '#c8636a', shadow: '#f0b890', brow: '#a9a4ba', wrinkle: 1 } } },
];
