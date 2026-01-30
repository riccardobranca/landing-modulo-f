'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// Base prompt
const basePrompt = `Scrivi una cover letter per questa posizione:

[annuncio]

Basandoti su questo profilo:

[breve riassunto esperienze rilevanti]

La lettera deve:
- Essere lunga massimo 250 parole
- Aprire con un riferimento specifico all'azienda o al ruolo, non con "Mi chiamo..."
- Collegare 2-3 mie esperienze concrete ai requisiti dell'annuncio
- Chiudere con una call to action
- Tono professionale ma non freddo
- NON usare frasi fatte come "sono una persona dinamica" o "team player"`;

// Situation-specific prompts
type SituationId = 'sector_change' | 'gap' | 'first_job';

const situationPrompts: Record<SituationId, { title: string; desc: string; prompt: string }> = {
  sector_change: {
    title: 'Cambio settore',
    desc: 'Quando venite da un settore diverso',
    prompt: `Scrivi una cover letter per [posizione] sapendo che vengo da un settore diverso [quale].
Devo spiegare perché il mio background è comunque rilevante e cosa mi motiva a questo cambio.`,
  },
  gap: {
    title: 'Gap nel CV',
    desc: 'Per spiegare un periodo di assenza',
    prompt: `Scrivi una cover letter per [posizione].
Ho un gap di [X anni] nel mio CV per [motivo: malattia, famiglia, formazione, etc.].
Voglio affrontare questo aspetto in modo positivo senza giustificarmi eccessivamente.`,
  },
  first_job: {
    title: 'Prima esperienza',
    desc: 'Senza esperienza lavorativa nel settore',
    prompt: `Scrivi una cover letter per [posizione junior].
Non ho esperienza lavorativa nel settore ma ho [studi/progetti/volontariato].
Devo trasmettere motivazione e potenziale.`,
  },
};

// How to not sound like a robot
const humanizeTips = [
  { num: 1, tip: 'Aggiungete un dettaglio specifico sull\'azienda', desc: 'Qualcosa che avete letto, un prodotto che avete usato, una notizia recente' },
  { num: 2, tip: 'Inserite un elemento personale', desc: 'Perché questa azienda, perché questo ruolo' },
  { num: 3, tip: 'Togliete le frasi che potrebbero stare in qualsiasi lettera', desc: 'Se potrebbe funzionare per qualsiasi azienda, non va bene' },
  { num: 4, tip: 'Leggete ad alta voce', desc: 'Se suona come un robot, riscrivete' },
];

// Troubleshooting
const troubleshooting = [
  { problem: 'La lettera sembra generica', solution: 'Aggiungete un dettaglio specifico sull\'azienda (un progetto recente, un valore aziendale). Chiedete: "Rendi più specifico il riferimento all\'azienda, menzionando [dettaglio]"' },
  { problem: 'Il tono è troppo formale/freddo', solution: 'Provate: "Riscrivi con un tono più caldo e autentico, come se parlassi a un futuro collega che rispetti."' },
  { problem: 'È troppo lunga', solution: 'Specificate sempre il limite: "Massimo 200 parole" o "Una pagina" nel prompt iniziale.' },
  { problem: 'Non so cosa scrivere per il cambio settore', solution: 'Usate il prompt specifico e aggiungete: "Le mie competenze trasferibili sono [X, Y, Z]. Spiega come si applicano al nuovo settore."' },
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

function SituationTabs() {
  const [active, setActive] = useState<SituationId>('sector_change');

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {(Object.keys(situationPrompts) as SituationId[]).map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`tab-button text-sm ${active === key ? 'active' : ''}`}
          >
            {situationPrompts[key].title}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          <CopyablePrompt
            prompt={situationPrompts[active].prompt}
            title={situationPrompts[active].title}
          />
          <p className="mt-2 text-sm text-[var(--text-muted)]">{situationPrompts[active].desc}</p>
        </motion.div>
      </AnimatePresence>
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

export function CoverLetterSection() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <AnimatedSection>
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full bg-[var(--accent-primary)] text-white text-sm font-medium">
            ESERCIZIO
          </span>
          <span className="text-sm text-[var(--text-muted)]">20-30 min • Base-Intermedio</span>
        </div>
      </AnimatedSection>

      {/* F.6.1 - Il paradosso */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.6.1 — Il paradosso della cover letter</h3>
          <p className="text-[var(--text-secondary)]">
            La cover letter è in una posizione strana: molti recruiter dicono di non leggerla,
            ma la sua assenza può essere notata negativamente.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="success-card">
            <p className="font-medium mb-2">La soluzione</p>
            <p className="text-sm text-[var(--text-secondary)]">
              Scriverne una efficace velocemente. L&apos;AI è perfetta per questo: può generare una buona base
              che voi personalizzate con elementi autentici.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* F.6.2 - Template base */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.6.2 — Template e prompt base</h3>
        </AnimatedSection>

        <AnimatedSection>
          <CopyablePrompt prompt={basePrompt} title="Prompt base per cover letter" />
        </AnimatedSection>
      </div>

      {/* F.6.3 - Come non sembrare un robot */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.6.3 — Come non sembrare un robot</h3>
          <p className="text-[var(--text-secondary)]">
            Le cover letter generate da AI spesso suonano generiche. Per distinguervi:
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 gap-4">
          {humanizeTips.map((item) => (
            <StaggerItem key={item.num}>
              <div className="glass-card p-4 h-full">
                <div className="flex gap-3">
                  <span className="w-8 h-8 rounded-full bg-[var(--accent-primary)] text-white font-bold flex items-center justify-center flex-shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <p className="font-medium text-sm">{item.tip}</p>
                    <p className="text-xs text-[var(--text-muted)] mt-1">{item.desc}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* F.6.4 - Prompt per situazioni specifiche */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.6.4 — Prompt per situazioni specifiche</h3>
          <p className="text-[var(--text-secondary)]">
            Prompt adattati per casi particolari.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <SituationTabs />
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
