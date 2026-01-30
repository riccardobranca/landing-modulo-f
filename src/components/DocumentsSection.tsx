'use client';

import { useState } from 'react';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// PDF Limits
const pdfLimits = [
  { provider: 'ChatGPT', limit: '~50MB' },
  { provider: 'Claude', limit: '~30MB' },
];

// Contract Analysis
const contractCan = [
  'Spiegare clausole in linguaggio semplice',
  'Identificare punti che meritano attenzione',
  'Confrontare con clausole standard',
  'Evidenziare termini insoliti',
];

const contractCannot = [
  'Darvi consulenza legale',
  'Garantire che la sua interpretazione sia corretta',
  'Considerare la vostra situazione specifica',
];

// Presentation Workflow
const presentationWorkflow = [
  { step: 1, who: 'VOI', task: 'Definite obiettivo e pubblico', color: 'var(--color-warning)' },
  { step: 2, who: 'AI', task: 'Genera scaletta', color: 'var(--accent-primary)' },
  { step: 3, who: 'VOI', task: 'Rivedete e aggiustate la scaletta', color: 'var(--color-warning)' },
  { step: 4, who: 'AI', task: 'Scrive contenuto per ogni slide', color: 'var(--accent-primary)' },
  { step: 5, who: 'VOI', task: 'Rivedete, tagliate, personalizzate', color: 'var(--color-warning)' },
  { step: 6, who: 'VOI o AI', task: 'Create i visual', color: 'var(--accent-lighter)' },
  { step: 7, who: 'VOI', task: 'Rifinitura finale', color: 'var(--color-warning)' },
];

// Presentation Tools
const presentationTools = [
  { name: 'Gamma.app', desc: 'Genera presentazioni complete da un prompt. Esportabile in PPTX.' },
  { name: 'Beautiful.ai', desc: 'Layout automatici che si adattano al contenuto.' },
  { name: 'Canva (con AI)', desc: 'Magic Design genera presentazioni da prompt o documenti.' },
  { name: 'Microsoft Designer', desc: 'Integrato nell\'ecosistema Microsoft 365.' },
];

// Common Errors
const presentationErrors = [
  { error: 'Generare tutto e non rivedere', fix: 'Date, nomi, fatti vanno sempre verificati' },
  { error: 'Slide con muro di testo', fix: 'L\'AI scrive troppo se non la limitate. Risultato: slide illeggibili' },
  { error: 'Visual generici', fix: 'Meglio un\'icona semplice o nessuna immagine che stock photos' },
  { error: 'Fidarsi della struttura senza riflettere', fix: 'Ha senso per il vostro pubblico? Per il tempo che avete?' },
];

// Prompts
const prompts = {
  pdf: `Analizza questo PDF e:
1. Riassumi il contenuto principale
2. Estrai i punti chiave
3. Identifica le sezioni più importanti
4. Segnala eventuali aspetti da approfondire`,
  contract: `Analizza questo contratto e:
1. Spiega in linguaggio semplice le clausole principali
2. Identifica obblighi per ciascuna parte
3. Evidenzia clausole potenzialmente sfavorevoli
4. Segnala termini che sembrano insoliti o da verificare

IMPORTANTE: Questo non è consulenza legale. Segnalami cosa dovrei approfondire con un professionista.

"""
[CONTRATTO]
"""`,
  emailToTable: `Queste email contengono informazioni su candidati per una posizione.
Estrai in formato tabella: Nome, Email, Anni esperienza, Competenze chiave, Disponibilità.

"""
[EMAIL]
"""`,
  meetingNotes: `Questi sono appunti di una riunione. Estrai:
1. Decisioni prese
2. Action items (CHI - COSA - QUANDO)
3. Punti rimasti aperti

"""
[APPUNTI]
"""`,
  slideOutline: `Crea scaletta per presentazione di [N] minuti su [ARGOMENTO].
Pubblico: [descrizione del pubblico].
Obiettivo: [cosa devono ricordare/fare dopo la presentazione].

Struttura richiesta:
- Slide titolo
- Apertura (1 slide)
- [N] sezioni con 2-3 slide ciascuna
- Call to action (1 slide)
- Slide Q&A

Per ogni slide indica: titolo + massimo 3 bullet point.`,
  slideContent: `Slide: [TITOLO DELLA SLIDE]
Contesto: [dove si inserisce nella presentazione]

Scrivi:
- Titolo alternativo (se ne trovi uno migliore)
- 3-4 bullet point (massimo 8 parole ciascuno)
- Nota per speaker (cosa dire a voce, non mostrare)
- Suggerimento visual (tipo di grafico, immagine o icona)`,
};

type PromptKey = keyof typeof prompts;

function CopyablePrompt({ promptKey, title }: { promptKey: PromptKey; title: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompts[promptKey]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card p-5">
      <div className="flex justify-between items-start mb-3">
        <p className="font-semibold">{title}</p>
        <button
          onClick={copyToClipboard}
          className="text-xs px-2 py-1 rounded bg-[var(--bg-elevated)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
        >
          {copied ? 'Copiato!' : 'Copia'}
        </button>
      </div>
      <pre className="code-block text-sm whitespace-pre-wrap">{prompts[promptKey]}</pre>
    </div>
  );
}

export function DocumentsSection() {
  return (
    <div className="space-y-12">
      {/* F.4.1 - Upload e analisi PDF */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.4.1 — Upload e analisi di PDF</h3>
          <p className="text-[var(--text-secondary)]">
            Tutti i principali chatbot supportano l&apos;upload di PDF. Potete caricare documenti e fare domande su di essi.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-3">Limiti da conoscere</p>
              <div className="space-y-3">
                {pdfLimits.map((item) => (
                  <div key={item.provider} className="flex justify-between items-center border-b border-[var(--border-subtle)] pb-2">
                    <span className="font-medium">{item.provider}</span>
                    <span className="text-[var(--text-muted)]">{item.limit}</span>
                  </div>
                ))}
                <ul className="space-y-1 text-sm text-[var(--text-muted)] mt-3">
                  <li>• PDF scansionati (immagini) potrebbero non essere letti correttamente</li>
                  <li>• Documenti molto lunghi potrebbero essere elaborati solo parzialmente</li>
                </ul>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <CopyablePrompt promptKey="pdf" title="Prompt per analisi PDF" />
          </AnimatedSection>
        </div>
      </div>

      {/* F.4.3 - Contratti */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.4.3 — Analizzare contratti e documenti legali</h3>
          <p className="text-[var(--text-secondary)]">
            L&apos;AI può aiutarvi a capire documenti legali, ma <strong>non sostituisce un avvocato</strong>.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-3 text-[var(--color-success)]">Cosa l&apos;AI può fare</p>
              <ul className="space-y-2">
                {contractCan.map((item, idx) => (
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
              <p className="font-semibold mb-3 text-[var(--color-error)]">Cosa l&apos;AI NON può fare</p>
              <ul className="space-y-2">
                {contractCannot.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--color-error)]">✗</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection>
          <CopyablePrompt promptKey="contract" title="Prompt per analisi contratto" />
        </AnimatedSection>
      </div>

      {/* F.4.4 - Estrarre dati */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.4.4 — Estrarre dati da documenti non strutturati</h3>
          <p className="text-[var(--text-secondary)]">
            L&apos;AI eccelle nel trasformare informazioni disordinate in dati strutturati.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <CopyablePrompt promptKey="emailToTable" title="Da email a tabella" />
          </AnimatedSection>

          <AnimatedSection>
            <CopyablePrompt promptKey="meetingNotes" title="Da appunti a action items" />
          </AnimatedSection>
        </div>
      </div>

      {/* F.4.5 - Presentazioni */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.4.5 — Presentazioni e slide</h3>
          <p className="text-[var(--text-secondary)]">
            L&apos;AI accelera la produzione, ma le decisioni strategiche restano vostre.
            Una presentazione mediocre fatta velocemente con AI resta una presentazione mediocre.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mb-6">
          <div className="glass-card p-6">
            <p className="font-semibold mb-4">Il workflow consigliato</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {presentationWorkflow.map((item, idx) => (
                <div key={item.step} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                      style={{ background: item.color }}
                    >
                      {item.step}
                    </div>
                    <p className="text-[10px] font-bold mt-1" style={{ color: item.color }}>{item.who}</p>
                    <p className="text-[9px] text-[var(--text-muted)] text-center max-w-[70px] mt-0.5">{item.task}</p>
                  </div>
                  {idx < presentationWorkflow.length - 1 && (
                    <div className="w-4 h-0.5 bg-[var(--border-default)] mx-1 mt-[-15px]" />
                  )}
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-[var(--text-muted)] mt-4">
              I passaggi 1, 3, 5 e 7 sono <strong>vostri</strong>. L&apos;AI è un assistente, non un sostituto.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <AnimatedSection>
            <CopyablePrompt promptKey="slideOutline" title="Prompt per scaletta presentazione" />
          </AnimatedSection>

          <AnimatedSection>
            <CopyablePrompt promptKey="slideContent" title="Prompt per contenuto slide" />
          </AnimatedSection>
        </div>

        <AnimatedSection className="mb-6">
          <div className="warning-card">
            <p className="font-medium mb-2">Attenzione</p>
            <p className="text-sm text-[var(--text-secondary)]">
              L&apos;AI tende a scrivere <strong>troppo</strong> per ogni slide. Siate espliciti sui limiti di parole.
              Una slide con 50 parole è illeggibile. Regola pratica: se non si legge in 3 secondi, c&apos;è troppo testo.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mb-6">
          <div className="glass-card p-5">
            <p className="font-semibold mb-4">Tool dedicati per presentazioni</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {presentationTools.map((tool) => (
                <div key={tool.name} className="border-l-2 border-[var(--accent-primary)] pl-3">
                  <p className="font-medium text-sm">{tool.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">{tool.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="error-card">
            <p className="font-medium mb-3">Errori comuni da evitare</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {presentationErrors.map((item) => (
                <div key={item.error}>
                  <p className="text-sm font-medium text-[var(--color-error)]">✗ {item.error}</p>
                  <p className="text-xs text-[var(--text-muted)]">{item.fix}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
