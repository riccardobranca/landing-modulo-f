'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// F.3.1 - AI Research Capabilities
const researchGood = [
  'Spiegare concetti che non conoscete',
  'Suggerire dove cercare informazioni',
  'Organizzare quello che sapete già',
  'Generare domande da approfondire',
];

const researchBad = [
  'Fornire dati aggiornati e verificati',
  'Citare fonti affidabili (spesso le inventa)',
  'Distinguere fonti autorevoli da non autorevoli',
];

// F.3.2 - Tool Comparison
interface ResearchTool {
  name: string;
  feature: string;
  strengths: string[];
  bestFor: string;
}

const researchTools: ResearchTool[] = [
  {
    name: 'ChatGPT Deep Research',
    feature: 'Cerca su internet per diversi minuti',
    strengths: ['Report strutturati con fonti', 'Ricerche complesse'],
    bestFor: 'Ricerche che richiederebbero ore',
  },
  {
    name: 'Gemini Deep Research',
    feature: 'Integrato con Google Search',
    strengths: ['Informazioni recenti', 'Fonti web'],
    bestFor: 'Dati aggiornati',
  },
  {
    name: 'Claude Extended Thinking',
    feature: 'Ragiona più a lungo (non cerca sul web)',
    strengths: ['Analisi complesse', 'Ragionamento approfondito'],
    bestFor: 'Analisi, non dati aggiornati',
  },
  {
    name: 'Perplexity',
    feature: 'Progettato per la ricerca con citazioni',
    strengths: ['Citazioni cliccabili', 'Fonti verificabili'],
    bestFor: 'Fatti, dati, statistiche',
  },
  {
    name: 'NotebookLM',
    feature: 'Lavora SOLO sui vostri documenti',
    strengths: ['Non inventa', 'Risposte tracciabili', 'Audio/Video overview'],
    bestFor: 'Analisi documenti propri',
  },
];

function ToolsComparison() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {researchTools.map((tool) => (
        <div
          key={tool.name}
          className={`glass-card overflow-hidden transition-all ${selectedTool === tool.name ? 'ring-2 ring-[var(--accent-primary)]' : ''}`}
        >
          <button
            onClick={() => setSelectedTool(selectedTool === tool.name ? null : tool.name)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-[var(--bg-hover)] transition-colors"
          >
            <div>
              <p className="font-semibold">{tool.name}</p>
              <p className="text-sm text-[var(--text-muted)]">{tool.feature}</p>
            </div>
            <span className="text-[var(--accent-primary)] text-xl">
              {selectedTool === tool.name ? '−' : '+'}
            </span>
          </button>
          <AnimatePresence>
            {selectedTool === tool.name && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-0 border-t border-[var(--border-subtle)]">
                  <div className="grid sm:grid-cols-2 gap-4 mt-3">
                    <div>
                      <p className="text-xs font-medium text-[var(--text-muted)] mb-2">Punti di forza</p>
                      <ul className="space-y-1">
                        {tool.strengths.map((s, idx) => (
                          <li key={idx} className="text-sm text-[var(--text-secondary)] flex gap-2">
                            <span className="text-[var(--color-success)]">✓</span>
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[var(--text-muted)] mb-2">Ideale per</p>
                      <p className="text-sm text-[var(--accent-primary)] font-medium">{tool.bestFor}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

// F.3.4 - Verification Errors
const verificationErrors = [
  { type: 'Allucinazione totale', desc: 'Fatti, persone, eventi completamente inventati', color: 'var(--color-error)' },
  { type: 'Allucinazione parziale', desc: 'Fatti veri mescolati con dettagli inventati', color: 'var(--color-warning)' },
  { type: 'Citazione fantasma', desc: 'Paper, libri, articoli che non esistono', color: 'var(--color-error)' },
  { type: 'Dati obsoleti', desc: 'Informazioni che erano vere ma sono cambiate', color: 'var(--color-warning)' },
];

// Verification Checklist
const verificationChecklist = [
  'Ho verificato i fatti principali su fonti primarie?',
  'Le citazioni esistono davvero?',
  'I dati numerici sono aggiornati?',
  'Ho fatto cross-check su almeno due fonti?',
];

function VerificationChecklist() {
  const [checked, setChecked] = useState<boolean[]>(new Array(verificationChecklist.length).fill(false));

  const toggleItem = (idx: number) => {
    const newChecked = [...checked];
    newChecked[idx] = !newChecked[idx];
    setChecked(newChecked);
  };

  const allChecked = checked.every((c) => c);

  return (
    <div className="glass-card p-5">
      <p className="font-semibold mb-4">Checklist pre-pubblicazione</p>
      <div className="space-y-3">
        {verificationChecklist.map((item, idx) => (
          <label key={idx} className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={checked[idx]}
              onChange={() => toggleItem(idx)}
              className="w-5 h-5 rounded border-2 border-[var(--border-default)] checked:bg-[var(--color-success)] checked:border-[var(--color-success)]"
            />
            <span className={`text-sm transition-colors ${checked[idx] ? 'text-[var(--color-success)]' : 'text-[var(--text-secondary)]'}`}>
              {item}
            </span>
          </label>
        ))}
      </div>
      {allChecked && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 rounded-lg bg-[rgba(34,197,94,0.1)] text-[var(--color-success)] text-sm font-medium text-center"
        >
          Pronto per la pubblicazione!
        </motion.div>
      )}
    </div>
  );
}

// NotebookLM Features
const notebookLMFeatures = [
  { name: 'Audio Overview', desc: 'Genera un podcast di 10-20 minuti sui vostri documenti' },
  { name: 'Video Overview', desc: 'Crea una presentazione video automatica' },
  { name: 'Study Guide', desc: 'Quiz e flashcard per studiare' },
  { name: 'Mind Map', desc: 'Mappa concettuale interattiva' },
];

export function ResearchSection() {
  return (
    <div className="space-y-12">
      {/* F.3.1 - AI come assistente di ricerca */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.3.1 — L&apos;AI come assistente di ricerca</h3>
          <p className="text-[var(--text-secondary)]">
            L&apos;AI può accelerare enormemente la ricerca, ma con un caveat importante:{' '}
            <strong>può inventare informazioni</strong>. Usatela per orientarvi, mai come fonte finale.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-3 text-[var(--color-success)]">Cosa fa bene</p>
              <ul className="space-y-2">
                {researchGood.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--color-success)]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="glass-card p-5 h-full border-l-4 border-l-[var(--color-error)]">
              <p className="font-semibold mb-3 text-[var(--color-error)]">Cosa fa male</p>
              <ul className="space-y-2">
                {researchBad.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--color-error)]">✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* F.3.2 & F.3.3 - Tool Comparison */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.3.2 — Strumenti di ricerca a confronto</h3>
          <p className="text-[var(--text-secondary)]">
            Ogni strumento ha punti di forza diversi. Cliccate per espandere i dettagli.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <ToolsComparison />
        </AnimatedSection>
      </div>

      {/* NotebookLM Special */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.3.3 — NotebookLM: funzionalità speciali</h3>
          <p className="text-[var(--text-secondary)]">
            NotebookLM lavora <strong>solo</strong> sui documenti che caricate voi. Non inventa, non mescola con conoscenze esterne.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {notebookLMFeatures.map((feature) => (
            <StaggerItem key={feature.name}>
              <div className="glass-card p-4 h-full text-center">
                <p className="font-semibold text-[var(--accent-primary)]">{feature.name}</p>
                <p className="text-sm text-[var(--text-muted)] mt-2">{feature.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* F.3.4 - Verificare le fonti */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.3.4 — Verificare le fonti: non fidarsi mai ciecamente</h3>
          <p className="text-[var(--text-secondary)]">
            L&apos;AI può inventare informazioni con la stessa sicurezza con cui riporta fatti veri.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mb-6">
          <div className="error-card">
            <p className="font-medium mb-3">Tipi di errori da cui difendersi</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {verificationErrors.map((error) => (
                <div key={error.type} className="flex gap-2">
                  <span style={{ color: error.color }}>●</span>
                  <div>
                    <p className="text-sm font-medium">{error.type}</p>
                    <p className="text-xs text-[var(--text-muted)]">{error.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-4">Tecniche di verifica</p>
              <ol className="space-y-3">
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-xs flex items-center justify-center flex-shrink-0">1</span>
                  <div>
                    <p className="font-medium text-sm">Chiedete le fonti esplicitamente</p>
                    <p className="text-xs text-[var(--text-muted)]">&quot;Se non hai una fonte verificabile, scrivi &apos;da verificare&apos;&quot;</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-xs flex items-center justify-center flex-shrink-0">2</span>
                  <div>
                    <p className="font-medium text-sm">Usate strumenti con citazioni native</p>
                    <p className="text-xs text-[var(--text-muted)]">Perplexity, ChatGPT con web search, Gemini con grounding</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-xs flex items-center justify-center flex-shrink-0">3</span>
                  <div>
                    <p className="font-medium text-sm">Cross-check su più piattaforme</p>
                    <p className="text-xs text-[var(--text-muted)]">Se concordano, è probabilmente vero — ma verificate comunque</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-xs flex items-center justify-center flex-shrink-0">4</span>
                  <div>
                    <p className="font-medium text-sm">Verifica diretta su fonti primarie</p>
                    <p className="text-xs text-[var(--text-muted)]">Siti ufficiali, Google Scholar, documenti originali</p>
                  </div>
                </li>
              </ol>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <VerificationChecklist />
          </AnimatedSection>
        </div>
      </div>

      {/* F.3.5 - Ricerca per colloqui */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.3.5 — Ricerca su aziende e mercato (per colloqui)</h3>
          <p className="text-[var(--text-secondary)]">
            Prima di un colloquio, l&apos;AI può aiutarvi a raccogliere informazioni sull&apos;azienda.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card p-5">
            <p className="font-semibold mb-3">Prompt per preparazione colloquio</p>
            <pre className="code-block text-sm whitespace-pre-wrap">{`Sto per fare un colloquio con [nome azienda] per la posizione di [ruolo].

Aiutami a prepararmi raccogliendo informazioni su:
1. Cosa fa l'azienda (prodotti/servizi principali)
2. Mission e valori dichiarati
3. Notizie recenti rilevanti
4. Competitor principali
5. Cultura aziendale
6. Domande intelligenti che potrei fare al colloquio

Per le informazioni più recenti, indicami cosa cercare online.`}</pre>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-4">
          <div className="warning-card">
            <p className="font-medium mb-2">Importante</p>
            <p className="text-sm text-[var(--text-secondary)]">
              Usate anche <strong>Perplexity</strong> per informazioni aggiornate, e verificate sempre sul sito ufficiale dell&apos;azienda.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
