'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// ATS Workflow
const atsWorkflow = [
  { step: 1, label: 'CV', desc: 'Il vostro curriculum', icon: '📄' },
  { step: 2, label: 'PARSING', desc: 'L\'ATS estrae i dati', icon: '🔍' },
  { step: 3, label: 'SCORE', desc: 'Confronto con requisiti', icon: '📊' },
  { step: 4, label: 'RECRUITER', desc: 'Solo se supera la soglia', icon: '👤' },
];

function ATSWorkflow() {
  return (
    <div className="py-4">
      <div className="flex items-center justify-center gap-2 md:gap-4 flex-wrap">
        {atsWorkflow.map((item, idx) => (
          <div key={item.label} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-dark)] flex items-center justify-center text-2xl shadow-lg">
                {item.icon}
              </div>
              <p className="mt-2 text-xs font-bold text-[var(--accent-primary)]">{item.label}</p>
              <p className="text-[10px] text-[var(--text-muted)] text-center max-w-[70px]">{item.desc}</p>
            </div>
            {idx < atsWorkflow.length - 1 && (
              <div className="w-6 md:w-10 h-0.5 bg-[var(--border-default)] mx-1 mt-[-20px]">
                <div className="w-0 h-0 border-t-4 border-b-4 border-l-6 border-transparent border-l-[var(--border-default)] float-right mt-[-3px]" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// CV Workflow Steps
const cvWorkflowSteps = [
  { num: 1, title: 'CV base completo', desc: 'Un documento con TUTTE le vostre esperienze, competenze, risultati. Non lo mandate a nessuno: è il vostro archivio.' },
  { num: 2, title: 'Annuncio specifico', desc: 'L\'offerta di lavoro per cui volete candidarvi.' },
  { num: 3, title: 'AI + voi', desc: 'L\'AI analizza l\'annuncio, confronta con il vostro CV, e crea una versione personalizzata. Voi verificate e rifinite.' },
  { num: 4, title: 'CV personalizzato', desc: 'Pronto per quella specifica candidatura.' },
];

// Prompts
const cvPrompt = `Sei un esperto di recruiting e career coaching. Ti fornisco il mio CV completo e un annuncio di lavoro per cui voglio candidarmi.

Il tuo compito è:
1. Analizzare l'annuncio e identificare le competenze chiave richieste
2. Confrontarle con il mio CV
3. Riscrivere il mio CV enfatizzando le esperienze e competenze più rilevanti per questa posizione
4. Usare, dove appropriato, le stesse parole chiave presenti nell'annuncio
5. Mantenere tutto veritiero — non inventare esperienze che non ho
6. Aggiungere metriche e numeri dove possibile

Output: il CV riscritto, pronto per essere formattato.

---
IL MIO CV:
[incollare CV completo]

---
L'ANNUNCIO:
[incollare annuncio]`;

const iterationPrompt = `Migliora il CV con queste modifiche:
- Il sommario iniziale è troppo lungo, riducilo a 3 righe
- Aggiungi più enfasi sulla mia esperienza con [competenza]
- Questa esperienza [quale] è poco rilevante, riducila
- Quantifica dove possibile: "gestito team" → "gestito team di X persone"`;

const atsKeywordPrompt = `Il tool ATS indica che mancano queste keyword: [lista].
Riformula il CV includendole dove appropriato, senza inventare competenze che non ho.`;

// Don'ts
const cvDonts = [
  { title: 'Non inventare esperienze o competenze', desc: 'L\'AI può abbellire la forma, non inventare la sostanza. Al colloquio sarete scoperti.' },
  { title: 'Non copiare e incollare senza leggere', desc: 'L\'AI può fare errori, usare toni inappropriati, o non capire il contesto.' },
  { title: 'Non usare lo stesso CV per tutte le candidature', desc: 'Vanifica tutto il lavoro fatto.' },
  { title: 'Non eliminare esperienze rilevanti per far spazio', desc: 'Piuttosto, riducete quelle meno rilevanti.' },
];

// ATS Tools
const atsTools = [
  { name: 'Teal', url: 'tealhq.com', desc: 'Gratuito con funzionalità base' },
  { name: 'Jobscan', url: 'jobscan.co', desc: 'Confronta CV e annuncio, dà un punteggio' },
];

// Troubleshooting
const troubleshooting = [
  {
    problem: 'Il CV risulta troppo lungo',
    solution: 'Chiedete: "Riduci a una pagina, eliminando i dettagli meno rilevanti per questa specifica posizione. Mantieni solo i risultati più significativi."',
  },
  {
    problem: 'Lo score ATS resta sotto il 70%',
    solution: 'Verificate che le keyword dell\'annuncio appaiano nel corpo del CV. Usate le esatte parole dell\'annuncio. Aggiungete una sezione "Competenze".',
  },
  {
    problem: 'Il tono sembra troppo generico/robotico',
    solution: 'Chiedete di usare verbi d\'azione specifici. Aggiungete numeri e risultati concreti manualmente. Riscrivete il sommario con la vostra voce.',
  },
  {
    problem: 'L\'AI non capisce il mio settore',
    solution: 'Fornite più contesto: "Nel settore [X], le competenze chiave sono [Y, Z]. Riformula il CV enfatizzando queste aree."',
  },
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

export function CVExerciseSection() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <AnimatedSection>
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 rounded-full bg-[var(--accent-primary)] text-white text-sm font-medium">
            ESERCIZIO
          </span>
          <span className="text-sm text-[var(--text-muted)]">45-60 min (prima volta) • Intermedio</span>
        </div>
        <p className="text-[var(--text-secondary)]">
          Seguite questo esercizio passo per passo per creare un CV ottimizzato per una posizione specifica.
        </p>
      </AnimatedSection>

      {/* F.5.1 - Perché il CV unico non funziona */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.5.1 — Perché il CV &quot;unico&quot; non funziona più</h3>
          <p className="text-[var(--text-secondary)]">
            Prima che un essere umano veda il vostro CV, l&apos;<strong>ATS</strong> (Applicant Tracking System) lo analizza,
            estrae le informazioni, le confronta con i requisiti dell&apos;annuncio, e assegna un punteggio.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card p-6">
            <p className="font-semibold mb-4 text-center">Come funziona un ATS</p>
            <ATSWorkflow />
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-6">
          <div className="warning-card">
            <p className="font-medium mb-2">Il problema</p>
            <p className="text-sm text-[var(--text-secondary)]">
              Lo stesso CV può funzionare benissimo per un&apos;azienda e essere scartato automaticamente da un&apos;altra,
              semplicemente perché usa parole diverse per descrivere le stesse competenze.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* F.5.2 - Il workflow */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.5.2 — Il workflow: CV base + annuncio → CV personalizzato</h3>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cvWorkflowSteps.map((step) => (
            <StaggerItem key={step.num}>
              <div className="glass-card p-4 h-full">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--accent-primary)] to-[var(--accent-dark)] text-white font-bold flex items-center justify-center mb-3">
                  {step.num}
                </div>
                <p className="font-semibold mb-1">{step.title}</p>
                <p className="text-sm text-[var(--text-muted)]">{step.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* F.5.3 - Prompt */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.5.3 — Prompt efficaci per ottimizzare il CV</h3>
        </AnimatedSection>

        <AnimatedSection>
          <CopyablePrompt prompt={cvPrompt} title="Prompt principale" />
        </AnimatedSection>
      </div>

      {/* F.5.4 - Iterare */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.5.4 — Iterare e migliorare</h3>
          <p className="text-[var(--text-secondary)]">
            La prima versione non sarà perfetta. Iterate con feedback specifici.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <CopyablePrompt prompt={iterationPrompt} title="Prompt per iterazione" />
        </AnimatedSection>
      </div>

      {/* F.5.5 - Verifica ATS */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.5.5 — Verificare con tool ATS</h3>
          <p className="text-[var(--text-secondary)]">
            Dopo aver creato il CV, verificatelo con strumenti che simulano un ATS.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="glass-card p-5 h-full">
              <p className="font-semibold mb-4">Tool consigliati</p>
              {atsTools.map((tool) => (
                <div key={tool.name} className="border-l-2 border-[var(--accent-primary)] pl-3 mb-3">
                  <p className="font-medium">{tool.name}</p>
                  <p className="text-sm text-[var(--text-muted)]">{tool.url} — {tool.desc}</p>
                </div>
              ))}
              <div className="mt-4 p-3 bg-[var(--bg-elevated)] rounded-lg">
                <p className="text-sm"><strong>Target:</strong> puntate a un match score del <span className="text-[var(--color-success)] font-bold">75%+</span></p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <CopyablePrompt prompt={atsKeywordPrompt} title="Se il punteggio è basso" />
          </AnimatedSection>
        </div>
      </div>

      {/* F.5.6 - Cosa NON fare */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.5.6 — Cosa NON fare</h3>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 gap-4">
          {cvDonts.map((item) => (
            <StaggerItem key={item.title}>
              <div className="glass-card p-4 border-l-4 border-l-[var(--color-error)]">
                <p className="font-medium text-sm text-[var(--color-error)]">✗ {item.title}</p>
                <p className="text-sm text-[var(--text-muted)] mt-1">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Troubleshooting */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">Troubleshooting</h3>
          <p className="text-[var(--text-secondary)]">
            Problemi comuni e come risolverli.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <TroubleshootingAccordion />
        </AnimatedSection>
      </div>
    </div>
  );
}
