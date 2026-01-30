'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// Headline errors
const headlineErrors = [
  'Headline vuota o con solo il job title ("Disoccupato", "Impiegato")',
  'Frasi generiche ("Alla ricerca di nuove opportunità")',
  'Troppo lungo e tagliato',
];

// Prompts
const headlinePrompt = `Aiutami a scrivere una headline LinkedIn efficace.

Il mio ruolo attuale/recente: [descrizione]
Le mie competenze principali: [elenco]
Il settore dove voglio lavorare: [settore]
Sto cercando: [tipo di posizione]

Dammi 5 alternative di headline (massimo 120 caratteri ciascuna), spiegando pro e contro di ognuna.`;

const aboutPrompt = `Scrivi un riepilogo LinkedIn professionale basato su queste informazioni:

Chi sono: [breve descrizione]
Esperienza principale: [cosa ho fatto]
Competenze distintive: [cosa so fare bene]
Cosa cerco: [tipo di ruolo/opportunità]

Il testo deve:
- Essere in prima persona
- Lungo circa 200-300 parole
- Includere queste keyword per il mio settore: [lista]
- Avere un tono professionale ma personale
- Terminare con una call to action o un invito al contatto`;

const fullReviewPrompt = `Ecco il mio profilo LinkedIn attuale:

Headline: [...]
About: [...]
Esperienza 1: [...]
Esperienza 2: [...]
Competenze elencate: [...]

Sto cercando posizioni come [ruolo] nel settore [settore].

Analizza il mio profilo e dammi:
1. I 3 problemi principali
2. Suggerimenti specifici per ogni sezione
3. Le versioni riscritte delle sezioni che vanno migliorate
4. Le keyword che mancano e dove inserirle`;

// Keyword locations
const keywordLocations = [
  { location: 'Headline', priority: 'Massima visibilità' },
  { location: 'About/Riepilogo', priority: 'Alta visibilità' },
  { location: 'Titoli delle esperienze', priority: 'Buona visibilità' },
  { location: 'Descrizioni delle esperienze', priority: 'Media visibilità' },
  { location: 'Sezione competenze', priority: 'Necessaria' },
];

// Troubleshooting
const troubleshooting = [
  { problem: 'La headline è troppo lunga (viene tagliata)', solution: 'LinkedIn taglia a 120 caratteri. Chiedete: "Riscrivi la headline in massimo 100 caratteri, mantenendo le keyword principali."' },
  { problem: 'L\'About sembra un CV ricopiato', solution: 'L\'About deve essere narrativo, non un elenco. Chiedete: "Riscrivi in prima persona, raccontando il mio percorso come una storia, non come un elenco di ruoli."' },
  { problem: 'Non ricevo visualizzazioni/contatti', solution: 'Verificate che le keyword del vostro settore siano presenti. L\'headline deve dire cosa FATE, non solo chi siete. Pubblicate contenuti regolarmente.' },
  { problem: 'Non so quali keyword usare', solution: 'Cercate 5-10 profili di persone con il ruolo che volete. Annotate le parole che ricorrono nelle loro headline e About. Quelle sono le vostre keyword.' },
];

function CopyablePrompt({ prompt, title }: { prompt: string; title: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(prompt);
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
      <pre className="code-block text-sm whitespace-pre-wrap">{prompt}</pre>
    </div>
  );
}

function HeadlineCounter() {
  const [text, setText] = useState('');
  const maxLength = 120;
  const remaining = maxLength - text.length;
  const isOver = remaining < 0;

  return (
    <div className="glass-card p-5">
      <p className="font-semibold mb-3">Prova la tua headline</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Scrivi qui la tua headline..."
        className="w-full p-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-sm resize-none focus:outline-none focus:border-[var(--accent-primary)]"
        rows={2}
      />
      <div className="flex justify-between items-center mt-2">
        <span className={`text-sm font-medium ${isOver ? 'text-[var(--color-error)]' : remaining < 20 ? 'text-[var(--color-warning)]' : 'text-[var(--text-muted)]'}`}>
          {remaining} caratteri rimasti
        </span>
        {isOver && (
          <span className="text-xs text-[var(--color-error)]">
            Verrà tagliata!
          </span>
        )}
      </div>
      {text.length > 0 && !isOver && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-3 p-3 bg-[var(--bg-elevated)] rounded-lg"
        >
          <p className="text-xs text-[var(--text-muted)] mb-1">Anteprima:</p>
          <p className="text-sm font-medium">{text}</p>
        </motion.div>
      )}
    </div>
  );
}

function TroubleshootingAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-2">
      {troubleshooting.map((item, idx) => (
        <div key={idx} className="glass-card overflow-hidden">
          <button
            onClick={() => setOpen(open === idx ? null : idx)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-[var(--bg-hover)] transition-colors"
          >
            <span className="font-medium text-sm">{item.problem}</span>
            <span className="text-[var(--accent-primary)]">{open === idx ? '−' : '+'}</span>
          </button>
          <AnimatePresence>
            {open === idx && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-0 border-t border-[var(--border-subtle)]">
                  <p className="text-sm text-[var(--text-secondary)] mt-3">{item.solution}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export function LinkedInSection() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <AnimatedSection>
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full bg-[var(--accent-primary)] text-white text-sm font-medium">
            ESERCIZIO
          </span>
          <span className="text-sm text-[var(--text-muted)]">30-45 min • Base</span>
        </div>
        <p className="text-[var(--text-secondary)]">
          LinkedIn è spesso il primo posto dove un recruiter vi cerca. Un profilo ottimizzato fa la differenza.
        </p>
      </AnimatedSection>

      {/* F.7.1 - Headline */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.7.1 — Headline: i 120 caratteri più importanti</h3>
          <p className="text-[var(--text-secondary)]">
            La headline appare ovunque: nei risultati di ricerca, quando commentate, quando inviate messaggi.
            È la prima cosa che la gente vede.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mb-6">
          <div className="error-card">
            <p className="font-medium mb-3">Errori comuni</p>
            <ul className="space-y-2">
              {headlineErrors.map((error, idx) => (
                <li key={idx} className="flex gap-2 text-sm">
                  <span className="text-[var(--color-error)]">✗</span>
                  <span className="text-[var(--text-secondary)]">{error}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <CopyablePrompt prompt={headlinePrompt} title="Prompt per headline" />
          </AnimatedSection>

          <AnimatedSection>
            <HeadlineCounter />
          </AnimatedSection>
        </div>
      </div>

      {/* F.7.2 - About */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.7.2 — About/Riepilogo: raccontarsi efficacemente</h3>
          <p className="text-[var(--text-secondary)]">
            La sezione About è il vostro spazio per raccontarvi. Deve essere in prima persona, concisa,
            e includere keyword rilevanti per il vostro settore.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <CopyablePrompt prompt={aboutPrompt} title="Prompt per About/Riepilogo" />
        </AnimatedSection>
      </div>

      {/* F.7.3 - Keyword e SEO */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.7.3 — Keyword e SEO del profilo</h3>
          <p className="text-[var(--text-secondary)]">
            I recruiter cercano candidati usando parole chiave. Se quelle parole non sono nel vostro profilo, non vi trovano.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-4">Come identificare le keyword giuste</p>
              <ol className="space-y-3">
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-xs flex items-center justify-center flex-shrink-0">1</span>
                  <span className="text-sm text-[var(--text-secondary)]">Guardate 5-10 annunci per posizioni che vi interessano</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-xs flex items-center justify-center flex-shrink-0">2</span>
                  <span className="text-sm text-[var(--text-secondary)]">Notate le parole che si ripetono</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-[var(--accent-primary)] text-white text-xs flex items-center justify-center flex-shrink-0">3</span>
                  <span className="text-sm text-[var(--text-secondary)]">Includetele nel vostro profilo (headline, about, esperienze)</span>
                </li>
              </ol>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-4">Dove inserire le keyword</p>
              <div className="space-y-2">
                {keywordLocations.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-[var(--border-subtle)] pb-2 last:border-0">
                    <span className="text-sm font-medium">{item.location}</span>
                    <span className="text-xs text-[var(--text-muted)] bg-[var(--bg-elevated)] px-2 py-1 rounded">{item.priority}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* F.7.4 - Revisione completa */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.7.4 — Prompt per revisione completa</h3>
          <p className="text-[var(--text-secondary)]">
            Per un&apos;analisi completa del vostro profilo esistente.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <CopyablePrompt prompt={fullReviewPrompt} title="Prompt per analisi profilo completo" />
        </AnimatedSection>
      </div>

      {/* Troubleshooting */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">Troubleshooting</h3>
        </AnimatedSection>

        <AnimatedSection>
          <TroubleshootingAccordion />
        </AnimatedSection>
      </div>
    </div>
  );
}
