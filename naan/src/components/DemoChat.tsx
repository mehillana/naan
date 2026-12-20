import {CheckCheck, ShieldCheck} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useEffect, useState} from 'react';
import type {NaanThemePreset} from '../themes/themes';
import type {LanguageCode} from '../types/chat';
import {NaanLogo} from './NaanLogo';

/* Conversa de mostra que es va escrivint sola a la pàgina d'inici */
const GUIONS: Partial<Record<LanguageCode, {sala: string; enLinia: string; xifrat: string; m1: string; m2: string; pregunta: string; opcions: [string, string]; m3: string; vot: string; vots: string}>> = {
  ca: {sala: 'Sopar de dissabte', enLinia: '3 en línia', xifrat: 'Xifrat', m1: 'Sopem junts dissabte? 🙌', m2: 'Sí! Faig una enquesta i triem', pregunta: 'On anem?', opcions: ['Pizzeria del barri', 'Ramen nou'], m3: 'Ramen, sens dubte 🍜', vot: 'vot', vots: 'vots'},
  es: {sala: 'Cena del sábado', enLinia: '3 en línea', xifrat: 'Cifrado', m1: '¿Cenamos juntos el sábado? 🙌', m2: '¡Sí! Hago una encuesta y elegimos', pregunta: '¿Dónde vamos?', opcions: ['Pizzería del barrio', 'Ramen nuevo'], m3: 'Ramen, sin duda 🍜', vot: 'voto', vots: 'votos'},
  en: {sala: 'Saturday dinner', enLinia: '3 online', xifrat: 'Encrypted', m1: 'Dinner together on Saturday? 🙌', m2: "Yes! I'll make a poll and we pick", pregunta: 'Where shall we go?', opcions: ['Local pizzeria', 'New ramen place'], m3: 'Ramen, no question 🍜', vot: 'vote', vots: 'votes'},
};

const PASSOS = [700, 1500, 900, 1400, 1300, 900, 1500, 900, 3600];

export function DemoChat({theme, language}: {theme: NaanThemePreset; language: LanguageCode}) {
  const g = GUIONS[language] ?? GUIONS.en!;
  const [pas, setPas] = useState(0);
  const redueix = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (redueix) {
      setPas(PASSOS.length - 1);
      return;
    }
    const id = window.setTimeout(() => setPas((p) => (p + 1) % PASSOS.length), PASSOS[pas]);
    return () => window.clearTimeout(id);
  }, [pas, redueix]);

  const escrivint = pas === 1 || pas === 6;
  const vots = pas >= 5 ? [1, 2] : pas >= 4 ? [1, 1] : [0, 0];
  const entra = {initial: {opacity: 0, y: 10, scale: 0.97}, animate: {opacity: 1, y: 0, scale: 1}, exit: {opacity: 0}, transition: {type: 'spring' as const, stiffness: 320, damping: 26}};

  return (
    <div className="relative rounded-3xl border border-white/65 bg-white/60 p-5 shadow-2xl backdrop-blur-2xl dark:border-slate-700/70 dark:bg-slate-900/65">
      <div className="flex items-center justify-between border-b border-slate-200/60 pb-3.5 dark:border-slate-800/80">
        <div className="flex items-center gap-3">
          <NaanLogo themePreset={theme.id} size="sm" animated={false} />
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">{g.sala}</p>
            <p className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {g.enLinia}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <ShieldCheck className="h-4 w-4" />
          {g.xifrat}
        </span>
      </div>

      <div className="mt-4 flex min-h-[292px] flex-col gap-3" aria-hidden="true">
        <AnimatePresence initial={false}>
          {pas >= 2 && (
            <motion.div key="m1" {...entra} className={`max-w-[80%] rounded-2xl rounded-ts-sm px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 ${theme.peerBubbleGlass}`}>
              <p className="mb-0.5 text-[11px] font-semibold text-rose-500">Marta</p>
              <p>{g.m1}</p>
            </motion.div>
          )}
          {pas >= 3 && (
            <motion.div key="m2" {...entra} className="flex justify-end">
              <div style={{background: theme.ownBubbleGradient}} className="max-w-[80%] rounded-2xl rounded-te-sm px-4 py-2.5 text-sm text-white shadow-md">
                <p>{g.m2}</p>
                <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/80">
                  <span className="tabular-nums">21:04</span>
                  <CheckCheck className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>
          )}
          {pas >= 4 && (
            <motion.div key="enquesta" {...entra} className="flex justify-end">
              <div className={`relative w-[78%] rounded-2xl px-4 py-3 text-xs ${theme.peerBubbleGlass}`}>
                <p className="mb-2 text-sm font-semibold text-slate-800 dark:text-slate-100">📊 {g.pregunta}</p>
                {g.opcions.map((op, i) => (
                  <div key={op} className="mb-1.5 last:mb-0">
                    <div className="mb-1 flex justify-between text-slate-600 dark:text-slate-300">
                      <span>{op}</span>
                      <span className="tabular-nums">{vots[i]} {vots[i] === 1 ? g.vot : g.vots}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-slate-200/70 dark:bg-slate-700/70">
                      <motion.div
                        className="h-full rounded-full"
                        style={{background: theme.accentGradient}}
                        animate={{width: `${(vots[i] / 3) * 100}%`}}
                        transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
                      />
                    </div>
                  </div>
                ))}
                <AnimatePresence>
                  {pas >= 5 && (
                    <motion.span
                      key="reaccio"
                      initial={{scale: 0, rotate: -30}}
                      animate={{scale: 1, rotate: 0}}
                      exit={{scale: 0}}
                      transition={{type: 'spring', stiffness: 500, damping: 14}}
                      className="absolute -bottom-3 left-3 rounded-full border border-white/70 bg-white px-1.5 py-0.5 text-sm shadow-md dark:border-slate-700 dark:bg-slate-800"
                    >
                      ❤️ 2
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
          {pas >= 7 && (
            <motion.div key="m3" {...entra} className={`max-w-[80%] rounded-2xl rounded-ts-sm px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 ${theme.peerBubbleGlass}`}>
              <p className="mb-0.5 text-[11px] font-semibold text-sky-600">Pol</p>
              <p>{g.m3}</p>
            </motion.div>
          )}
          {escrivint && (
            <motion.div key={`escriu-${pas}`} initial={{opacity: 0, y: 6}} animate={{opacity: 1, y: 0}} exit={{opacity: 0}} className={`inline-flex w-fit items-center gap-1 rounded-2xl rounded-ts-sm px-3.5 py-3 ${theme.peerBubbleGlass}`}>
              {[0, 0.16, 0.32].map((d) => (
                <motion.span key={d} animate={{y: [0, -4, 0], opacity: [0.4, 1, 0.4]}} transition={{duration: 0.9, repeat: Infinity, delay: d}} className="h-1.5 w-1.5 rounded-full bg-slate-500 dark:bg-slate-300" />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
