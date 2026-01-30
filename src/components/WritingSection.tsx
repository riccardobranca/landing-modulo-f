'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

// F.1.1 - Workflow Steps
const workflowSteps = [
  { num: 1, label: 'IDEA', desc: 'Sapete cosa volete comunicare, a chi, e perché', color: 'var(--accent-primary)' },
  { num: 2, label: 'OUTLINE AI', desc: 'L\'AI crea una scaletta strutturata', color: 'var(--accent-primary)' },
  { num: 3, label: 'DRAFT AI', desc: 'L\'AI genera una prima bozza', color: 'var(--accent-primary)' },
  { num: 4, label: 'REVIEW', desc: 'VOI leggete con occhio critico', color: 'var(--color-warning)' },
  { num: 5, label: 'REFINE AI', desc: 'L\'AI rifinisce sulla base delle vostre indicazioni', color: 'var(--accent-primary)' },
  { num: 6, label: 'FINALE', desc: 'Il documento finale è VOSTRO', color: 'var(--color-success)' },
];

function WorkflowDiagram() {
  return (
    <div className="py-6 overflow-x-auto">
      <div className="flex items-center justify-start md:justify-center gap-2 min-w-[700px] px-4">
        {workflowSteps.map((step, idx) => (
          <div key={step.label} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold shadow-lg transition-transform hover:scale-110"
                style={{ background: step.color }}
              >
                {step.num}
              </div>
              <p className="mt-2 text-xs font-bold text-center" style={{ color: step.color }}>{step.label}</p>
              <p className="mt-1 text-[10px] text-[var(--text-muted)] text-center max-w-[80px]">{step.desc}</p>
            </div>
            {idx < workflowSteps.length - 1 && (
              <div className="w-8 h-0.5 bg-[var(--border-default)] mx-1 mt-[-20px]" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// F.1.2 - 6 Fundamental Prompts
type PromptId = 'brainstorming' | 'outline' | 'draft' | 'editing' | 'tone' | 'synthesis';

const promptTemplates: Record<PromptId, { title: string; desc: string; prompt: string }> = {
  brainstorming: {
    title: '1. Brainstorming',
    desc: 'Per esplorare idee',
    prompt: `Genera 10 idee per [tipo contenuto] su [argomento].
Target: [pubblico].
Tono: [formale/informale/tecnico].`,
  },
  outline: {
    title: '2. Outline/Scaletta',
    desc: 'Prima di scrivere qualsiasi documento lungo',
    prompt: `Crea una scaletta dettagliata per [tipo documento] su [argomento].
Struttura: introduzione, [N] sezioni principali, conclusione.
Per ogni sezione: titolo + 3 bullet point chiave.`,
  },
  draft: {
    title: '3. Draft veloce',
    desc: 'Quando avete la struttura',
    prompt: `Scrivi una prima bozza di [tipo documento].
Lunghezza: [N] parole circa.
Includi: [elementi specifici].
Tono: [specificare].

[INCOLLA QUI LA SCALETTA O LE NOTE]`,
  },
  editing: {
    title: '4. Editing migliorativo',
    desc: 'Per migliorare una bozza esistente',
    prompt: `Rivedi questo testo:
- Migliora chiarezza e leggibilità
- Elimina ridondanze
- Mantieni il messaggio chiave
- Segnala passaggi poco chiari

"""
[IL VOSTRO TESTO]
"""`,
  },
  tone: {
    title: '5. Adattamento tono',
    desc: 'Per pubblici diversi',
    prompt: `Riscrivi questo testo per [nuovo pubblico].
Da: [tono attuale]
A: [tono desiderato]
Mantieni: tutti i fatti e dati.

"""
[IL VOSTRO TESTO]
"""`,
  },
  synthesis: {
    title: '6. Sintesi',
    desc: 'Per condensare documenti',
    prompt: `Riassumi questo testo in [N] parole / [N] bullet point.
Mantieni: [elementi essenziali].
Formato: [paragrafo/elenco/executive summary].

"""
[IL TESTO DA RIASSUMERE]
"""`,
  },
};

function PromptTemplates() {
  const [active, setActive] = useState<PromptId>('brainstorming');
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(promptTemplates[active].prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {(Object.keys(promptTemplates) as PromptId[]).map((key) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={`tab-button text-sm ${active === key ? 'active' : ''}`}
          >
            {promptTemplates[key].title}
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
          <div className="glass-card p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="font-semibold text-lg">{promptTemplates[active].title}</p>
                <p className="text-sm text-[var(--text-muted)]">{promptTemplates[active].desc}</p>
              </div>
              <button
                onClick={copyToClipboard}
                className="px-3 py-1.5 rounded-lg bg-[var(--accent-primary)] text-white text-sm font-medium hover:bg-[var(--accent-primary-hover)] transition-colors"
              >
                {copied ? 'Copiato!' : 'Copia'}
              </button>
            </div>
            <pre className="code-block text-sm whitespace-pre-wrap">{promptTemplates[active].prompt}</pre>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Demo: Notes to Email
const demoNotes = `call con Mario Rossi - TechCorp
- interessato al nostro servizio premium
- budget circa 50k
- vuole partire entro Q2
- preoccupato per l'integrazione con il loro CRM (Salesforce)
- chiedere al tecnico se fattibile
- mandare proposta entro venerdì
- ha menzionato che il CEO è molto esigente sulla reportistica`;

const demoEmail = `Gentile Mario,

grazie per il tempo dedicato alla nostra call di oggi.

Ricapitolo i punti discussi:
• Interesse per il nostro servizio premium, con un budget indicativo di 50k
• Timeline di avvio prevista entro Q2
• Necessità di integrazione con Salesforce (verifico la fattibilità con il nostro team tecnico)
• Attenzione particolare alle funzionalità di reportistica

Prossimi passi:
Vi invierò una proposta dettagliata entro venerdì, includendo specifiche sull'integrazione CRM e le opzioni di reportistica avanzata.

Resto a disposizione per qualsiasi chiarimento.

Cordiali saluti`;

function DemoSection() {
  const [showResult, setShowResult] = useState(false);

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="glass-card p-5">
        <p className="font-semibold mb-3 flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-[var(--color-warning)] text-white text-xs font-bold flex items-center justify-center">1</span>
          I vostri appunti (disordinati)
        </p>
        <pre className="code-block text-sm whitespace-pre-wrap">{demoNotes}</pre>
      </div>

      <div className="glass-card p-5">
        <p className="font-semibold mb-3 flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-[var(--color-success)] text-white text-xs font-bold flex items-center justify-center">2</span>
          Email generata (da rivedere)
        </p>
        {showResult ? (
          <motion.pre
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="code-block text-sm whitespace-pre-wrap"
          >
            {demoEmail}
          </motion.pre>
        ) : (
          <div className="code-block flex items-center justify-center h-[200px]">
            <button
              onClick={() => setShowResult(true)}
              className="btn-primary"
            >
              Genera email
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// When AI Helps
const aiHelps = [
  'Avete il blocco del foglio bianco — vi dà un punto di partenza',
  'Dovete riformulare lo stesso contenuto per pubblici diversi',
  'Servono varianti (10 titoli alternativi, 5 modi di dire la stessa cosa)',
  'Il compito è meccanico (correzione grammaticale, formattazione)',
  'Dovete sintetizzare documenti lunghi',
];

const aiDoesntHelp = [
  'Non sapete cosa volete dire — l\'AI non può pensare al posto vostro',
  'Servono informazioni specifiche e verificate — l\'AI può inventare',
  'Il testo richiede la vostra voce autentica (memoir, opinioni personali)',
  'State scrivendo per un pubblico che vi conosce bene',
];

// Voice Tips
const voiceTips = [
  { tip: 'Usate l\'AI per la struttura', desc: 'ma riscrivete i passaggi chiave con le vostre parole' },
  { tip: 'Aggiungete sempre almeno un elemento personale', desc: 'aneddoto, opinione, riferimento specifico' },
  { tip: 'Leggete ad alta voce', desc: 'se non suona come qualcosa che direste, riscrivete' },
  { tip: 'Chiedete all\'AI di imitare il vostro stile', desc: 'fornendo esempi di testi vostri precedenti' },
];

// Translation
const translationGood = [
  'Traduzione di testi informativi, email, documentazione',
  'Adattamento del tono per diverse culture',
  'Traduzione "localizzata" (non letterale, ma che suona naturale)',
  'Spiegazione di sfumature culturali',
];

const translationBad = [
  'Testi letterari dove lo stile è fondamentale',
  'Documenti legali dove ogni parola conta',
  'Marketing e copywriting (troppo legato alla cultura)',
  'Dialetti e varianti regionali',
  'Giochi di parole, umorismo culturalmente specifico',
];

export function WritingSection() {
  return (
    <div className="space-y-12">
      {/* F.1.1 - Come funziona */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.1.1 — Come funziona: l&apos;AI come primo draft</h3>
          <p className="text-[var(--text-secondary)]">
            Quando usate l&apos;AI per scrivere, non dovete partire da zero né accettare passivamente quello che produce.
            Esiste un workflow che combina i punti di forza dell&apos;AI con i vostri.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="glass-card p-6">
            <p className="font-semibold mb-4">Il workflow della scrittura con AI</p>
            <WorkflowDiagram />
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-6">
          <div className="warning-card">
            <p className="font-medium mb-2">Il passaggio cruciale</p>
            <p className="text-[var(--text-secondary)]">
              La <strong>review umana</strong> è il controllo di qualità indispensabile. Leggete con occhio critico,
              correggete errori, aggiungete dettagli che solo voi conoscete.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* F.1.2 - Workflow e prompt */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.1.2 — I 6 prompt fondamentali per la scrittura</h3>
          <p className="text-[var(--text-secondary)]">
            Template pronti da copiare e adattare. Cliccate su ogni tab per vedere il prompt.
          </p>
        </AnimatedSection>

        <AnimatedSection className="mb-6">
          <div className="quote-block">
            &quot;L&apos;AI scrive la bozza, voi scrivete la versione finale.&quot;
            <span className="block mt-2 text-sm not-italic">Mai pubblicare output AI senza review.</span>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <PromptTemplates />
        </AnimatedSection>
      </div>

      {/* Demo pratica */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">Demo pratica: dalla nota alla mail</h3>
          <p className="text-[var(--text-secondary)]">
            Vediamo il workflow in azione. Appunti di una call commerciale → email di follow-up professionale.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <DemoSection />
        </AnimatedSection>

        <AnimatedSection className="mt-4">
          <div className="success-card">
            <p className="font-medium mb-2">Il vostro lavoro</p>
            <p className="text-sm text-[var(--text-secondary)]">
              Verificare che i fatti siano corretti, aggiungere dettagli che conoscete solo voi, personalizzare il tono.
              Un&apos;email che avrebbe richiesto 15 minuti, pronta in 30 secondi per la vostra revisione.
            </p>
          </div>
        </AnimatedSection>
      </div>

      {/* F.1.3 - Quando aiuta */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.1.3 — Quando l&apos;AI aiuta davvero (e quando no)</h3>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="glass-card p-6 h-full border-l-4 border-l-[var(--color-success)]">
              <p className="font-semibold mb-4 text-[var(--color-success)]">L&apos;AI aiuta davvero quando:</p>
              <ul className="space-y-2">
                {aiHelps.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--color-success)]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="glass-card p-6 h-full border-l-4 border-l-[var(--color-error)]">
              <p className="font-semibold mb-4 text-[var(--color-error)]">L&apos;AI non aiuta quando:</p>
              <ul className="space-y-2">
                {aiDoesntHelp.map((item, idx) => (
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

      {/* F.1.4 - Mantenere la voce */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.1.4 — Mantenere la propria voce</h3>
          <p className="text-[var(--text-secondary)]">
            Un rischio dell&apos;uso intensivo dell&apos;AI è che tutti i testi finiscano per suonare uguali:
            corretti, fluidi, ma impersonali.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 gap-4">
          {voiceTips.map((item, idx) => (
            <StaggerItem key={idx}>
              <div className="glass-card p-4">
                <p className="font-medium text-[var(--accent-primary)]">{item.tip}</p>
                <p className="text-sm text-[var(--text-secondary)] mt-1">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* F.1.5 - Traduzione */}
      <div>
        <AnimatedSection className="mb-6">
          <h3 className="heading-subsection mb-3">F.1.5 — Traduzione: possibilità e limiti</h3>
          <p className="text-[var(--text-secondary)]">
            L&apos;AI è diventata molto capace nella traduzione, ma non è un traduttore professionista.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="glass-card p-6 h-full">
              <p className="font-semibold mb-3">Cosa fa bene</p>
              <ul className="space-y-2">
                {translationGood.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--color-success)]">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="glass-card p-6 h-full">
              <p className="font-semibold mb-3">Cosa richiede revisione umana</p>
              <ul className="space-y-2">
                {translationBad.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-sm text-[var(--text-secondary)]">
                    <span className="text-[var(--color-warning)]">!</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection className="mt-6">
          <div className="glass-card p-5">
            <p className="font-semibold mb-3">Prompt per traduzione di qualità</p>
            <pre className="code-block text-sm whitespace-pre-wrap">{`Traduci questo testo [dall'italiano all'inglese].

Contesto: è [tipo di documento, es: email professionale a cliente americano].
Tono desiderato: [formale/informale/neutro].
Il destinatario è [chi].

Se ci sono espressioni idiomatiche italiane, adattale all'equivalente inglese
invece di tradurle letteralmente.

Testo da tradurre:
[testo]`}</pre>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mt-4">
          <div className="warning-card">
            <p className="font-medium mb-2">Regola pratica</p>
            <p className="text-sm text-[var(--text-secondary)]">
              Per email e documenti di lavoro, l&apos;AI è ottima. Per contratti, materiali legali, o testi creativi,
              fate sempre revisionare da un madrelingua.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
