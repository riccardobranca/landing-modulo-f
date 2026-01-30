'use client';

import { useState } from 'react';
import { AnimatedSection } from '@/components/AnimatedSection';

// Prompt Templates for Synthesis
const synthesisPrompts = {
  summary: {
    title: 'Riassunto strutturato',
    prompt: `Riassumi questo documento in:
1. Sommario esecutivo (3 righe)
2. Punti chiave (elenco puntato, max 7 punti)
3. Implicazioni pratiche (cosa devo fare io)
4. Domande aperte (cosa non è chiaro)

"""
[DOCUMENTO]
"""`,
  },
  extraction: {
    title: 'Estrazione mirata',
    prompt: `Da questo documento, estrai solo:
- [tipo di informazione 1]
- [tipo di informazione 2]
- [tipo di informazione 3]

Se un'informazione non è presente, scrivi "Non trovato".

"""
[DOCUMENTO]
"""`,
  },
  comparison: {
    title: 'Confronto documenti',
    prompt: `Confronta questi due documenti e dimmi:
1. Differenze principali
2. Cosa è stato aggiunto/rimosso
3. Cambiamenti di tono o enfasi
4. Implicazioni pratiche delle differenze

DOCUMENTO 1:
"""
[testo]
"""

DOCUMENTO 2:
"""
[testo]
"""`,
  },
  analysis: {
    title: 'Analisi testo',
    prompt: `Analizza questo testo e dimmi:
- Tono generale (formale/informale, positivo/negativo, etc.)
- Pubblico target implicito
- Punti di forza della comunicazione
- Punti deboli o ambiguità
- Suggerimenti per migliorarlo

"""
[TESTO]
"""`,
  },
};

type PromptKey = keyof typeof synthesisPrompts;

function PromptCard({ promptKey }: { promptKey: PromptKey }) {
  const [copied, setCopied] = useState(false);
  const { title, prompt } = synthesisPrompts[promptKey];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card p-5 h-full flex flex-col">
      <div className="flex justify-between items-start mb-3">
        <p className="font-semibold">{title}</p>
        <button
          onClick={copyToClipboard}
          className="text-xs px-2 py-1 rounded bg-[var(--bg-elevated)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
        >
          {copied ? 'Copiato!' : 'Copia'}
        </button>
      </div>
      <pre className="code-block text-xs flex-1 whitespace-pre-wrap">{prompt}</pre>
    </div>
  );
}

// Extraction Examples
const extractionExamples = [
  { type: 'Da un contratto', extract: 'Estrai durata, importo, penali, clausole di recesso' },
  { type: 'Da un report', extract: 'Estrai i dati numerici principali e le conclusioni' },
  { type: 'Da un bando', extract: 'Estrai requisiti, scadenze, documenti richiesti' },
];

// Long Document Tips
const longDocTips = [
  { tool: 'Upload PDF', desc: 'ChatGPT e Claude supportano upload diretto' },
  { tool: 'NotebookLM', desc: 'Ideale per documenti multipli' },
  { tool: 'Spezzare in parti', desc: 'Sintetizzate separatamente e poi unite' },
];

export function SynthesizeSection() {
  return (
    <div className="space-y-12">
      {/* F.2.1 - Riassumere documenti lunghi */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.2.1 — Riassumere documenti lunghi</h3>
          <p className="text-[var(--text-secondary)]">
            Una delle applicazioni più utili dell&apos;AI è sintetizzare documenti che non avete tempo di leggere per intero.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <PromptCard promptKey="summary" />
        </AnimatedSection>

        <AnimatedSection className="mt-6">
          <div className="warning-card">
            <p className="font-medium mb-2">Per documenti molto lunghi (oltre 50-100 pagine)</p>
            <div className="grid sm:grid-cols-3 gap-3 mt-3">
              {longDocTips.map((tip) => (
                <div key={tip.tool} className="text-sm">
                  <p className="font-medium text-[var(--accent-primary)]">{tip.tool}</p>
                  <p className="text-[var(--text-muted)]">{tip.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* F.2.2 - Estrarre informazioni specifiche */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.2.2 — Estrarre informazioni specifiche</h3>
          <p className="text-[var(--text-secondary)]">
            Invece di leggere un documento intero cercando un&apos;informazione, chiedete all&apos;AI.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <PromptCard promptKey="extraction" />
          </AnimatedSection>

          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-4">Esempi pratici</p>
              <div className="space-y-4">
                {extractionExamples.map((ex) => (
                  <div key={ex.type} className="border-l-2 border-[var(--accent-primary)] pl-3">
                    <p className="font-medium text-sm">{ex.type}</p>
                    <p className="text-sm text-[var(--text-muted)]">&quot;{ex.extract}&quot;</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* F.2.3 - Confrontare documenti */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.2.3 — Confrontare documenti</h3>
          <p className="text-[var(--text-secondary)]">
            Quando dovete confrontare due versioni di un documento o due documenti diversi.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <PromptCard promptKey="comparison" />
        </AnimatedSection>
      </div>

      {/* F.2.4 - Analisi di testi */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.2.4 — Analisi di testi: tono, sentiment, struttura</h3>
          <p className="text-[var(--text-secondary)]">
            L&apos;AI può analizzare aspetti che a occhio nudo sono difficili da cogliere.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <PromptCard promptKey="analysis" />
        </AnimatedSection>

        <AnimatedSection className="mt-6">
          <div className="success-card">
            <p className="font-medium mb-2">Quando è particolarmente utile</p>
            <ul className="text-sm text-[var(--text-secondary)] space-y-1">
              <li>• Prima di inviare email importanti — analisi del tono</li>
              <li>• Per capire la comunicazione dei competitor</li>
              <li>• Per verificare se un testo è adatto al pubblico target</li>
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
