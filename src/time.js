// Gerçek İstanbul saati, güneşin konumu ve Melis'in nerede olduğu.
import { gsap } from './lib.js';

// Melis'in masada göründüğü saatler (temsili). Diğer saatlerde kahvede ya da uykuda görünür.
export const HOME = { hafta: [[8, 9.5], [18, 24], [0, 1.5]], sonu: [[10, 14], [16, 24], [0, 2]] };
export const SLEEP = { hafta: [1.5, 8], sonu: [2, 10] };

const fake = new URLSearchParams(location.search).get('saat'); // deneme için: ?saat=21.5
export function now() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric', year: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  let h = +p.hour + p.minute / 60;
  if (fake !== null && Number.isFinite(+fake)) h = ((+fake % 24) + 24) % 24;
  const hh = Math.floor(h + 1e-6), mm = Math.floor((h - hh) * 60 + 1e-6);
  const day = new Date(Date.UTC(+p.year, p.month - 1, +p.day)), doy = (day - Date.UTC(+p.year, 0, 0)) / 864e5;
  const k = [0, 6].includes(day.getUTCDay()) ? 'sonu' : 'hafta';
  const inn = ([a, b]) => h >= a && h < b;
  return { h, text: `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`, ...sun(doy), where: HOME[k].some(inn) ? 'home' : inn(SLEEP[k]) ? 'sleep' : 'out' };
}
// İstanbul için gün doğumu ve batımı (41.0° K, 29.0° D, UTC+3)
function sun(n) {
  const r = Math.PI / 180, B = (360 / 365) * (n - 81) * r, eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  const dec = -23.44 * Math.cos((360 / 365) * (n + 10) * r) * r, lat = 41 * r;
  const H = Math.acos((Math.sin(-0.83 * r) - Math.sin(lat) * Math.sin(dec)) / (Math.cos(lat) * Math.cos(dec))) / r / 15, noon = 15 - 29 / 15 - eot / 60;
  return { rise: noon - H, set: noon + H };
}
//            duvar      gökyüzü    güneş/ay   tepeler    siluet     yazı       zemin
const DAY = ['#ecd5da', '#c3e2ef', '#fff0bf', '#b2d3c5', '#6d9a9e', '#4a2338', '#dcbd9f'];
const GOLD = ['#f5cfb9', '#ffdcab', '#ff9d6b', '#e8b89f', '#a96c80', '#4a2338', '#d3a684'];
const DUSK = ['#8f5a7d', '#e79ab0', '#ffdf9e', '#a874a2', '#5f3a70', '#fff6ea', '#8d6a72'];
const NIGHT = ['#4b3759', '#26245a', '#fff6ea', '#453d78', '#1d1a40', '#fff6ea', '#5f4a5c'];
export const VARS = ['--wall', '--sky', '--sun', '--far', '--near', '--txt', '--floor'];
export function palette({ h, rise, set }) {
  const stops = [[0, NIGHT], [rise - 0.9, NIGHT], [rise - 0.1, DUSK], [rise + 0.6, GOLD], [rise + 1.6, DAY], [set - 1.6, DAY], [set - 0.5, GOLD], [set + 0.2, DUSK], [set + 1, NIGHT], [24, NIGHT]];
  const i = Math.max(0, stops.findIndex(([t]) => h <= t) - 1), [a, A] = stops[i], [b, B] = stops[i + 1], p = gsap.utils.clamp(0, 1, (h - a) / (b - a || 1));
  // Yazı rengi ara tona düşmesin: ya koyu ya açık.
  return A.map((c, k) => (k === 5 ? (p < 0.5 ? c : B[k]) : gsap.utils.interpolate(c, B[k], p)));
}
export const isNight = ({ h, rise, set }) => h < rise - 0.4 || h > set + 0.5;
