import { ES } from './es.js';
import { createContext, useContext } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { Observer } from 'gsap/Observer';
import { Physics2DPlugin } from 'gsap/Physics2DPlugin';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { CustomEase } from 'gsap/CustomEase';
import { CustomWiggle } from 'gsap/CustomWiggle';
gsap.registerPlugin(useGSAP, Draggable, InertiaPlugin, Observer, Physics2DPlugin, SplitText, DrawSVGPlugin, CustomEase, CustomWiggle);
CustomWiggle.create('wobble', { wiggles: 6, type: 'easeOut' });
export { gsap, useGSAP, Draggable, Observer, SplitText };
export const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const Lang = createContext('tr');
// L({tr,en}) aktif dildeki metni verir. İspanyolca, es.js içinde İngilizce metinle eşlenir; eksikse İngilizce görünür.
export const pick = (l, o) => (typeof o === 'string' ? o : l === 'es' ? o.es ?? ES[o.en] ?? o.en ?? o.tr : o[l] ?? o.tr ?? o.en ?? o.es ?? '');
export const useL = () => { const l = useContext(Lang); return (o) => pick(l, o); };
if (import.meta.env.DEV) window.gsap = gsap; // geliştirirken konsoldan oynamak için
