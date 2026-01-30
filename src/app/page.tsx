import { AnimatedSection } from '@/components/AnimatedSection';
import { WritingSection } from '@/components/WritingSection';
import { SynthesizeSection } from '@/components/SynthesizeSection';
import { ResearchSection } from '@/components/ResearchSection';
import { DocumentsSection } from '@/components/DocumentsSection';
import { CVExerciseSection } from '@/components/CVExerciseSection';
import { CoverLetterSection } from '@/components/CoverLetterSection';
import { LinkedInSection } from '@/components/LinkedInSection';

export default function ModuloF() {
  return (
    <main className="gradient-mesh min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-4">MODULO F</p>
            <h1 className="heading-hero mb-6">
              Scrittura, <span className="text-gradient">Ricerca</span> e Documenti
            </h1>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl mx-auto">
              Applicazioni pratiche dell&apos;AI per scrivere, sintetizzare, ricercare, e creare documenti
              professionali efficaci: CV, cover letter e profilo LinkedIn.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* TL;DR */}
      <section className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="quote-block">
              <strong>TL;DR</strong> — L&apos;AI è un ottimo co-pilota per la scrittura professionale: può
              accelerare la produzione, ma le decisioni strategiche e la voce autentica restano vostre.
              Per CV, cover letter e LinkedIn, l&apos;AI personalizza, voi verificate e raffinate.
            </div>
          </AnimatedSection>
        </div>
      </section>

      <div className="section-divider max-w-xl my-12" />

      {/* F.1 - Basi della scrittura */}
      <section id="scrittura" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">F.1</p>
            <h2 className="heading-section mb-4">Basi della scrittura con AI</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              Scrivere con l&apos;AI non è delegare, è collaborare. Il workflow giusto: voi portate idee
              e contesto, l&apos;AI porta velocità e varianti, voi rifinite e decidete.
            </p>
          </AnimatedSection>

          <WritingSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* F.2 - Sintetizzare */}
      <section id="sintetizzare" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">F.2</p>
            <h2 className="heading-section mb-4">Sintetizzare e analizzare</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              L&apos;AI eccelle nel condensare testi lunghi in riassunti mirati. Il segreto: dire
              chiaramente cosa vi serve estrarre.
            </p>
          </AnimatedSection>

          <SynthesizeSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* F.3 - Ricerca */}
      <section id="ricerca" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">F.3</p>
            <h2 className="heading-section mb-4">Ricerca e fact-checking</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              L&apos;AI può accelerare la ricerca, ma può anche inventare. Strumenti diversi per
              obiettivi diversi, e la verifica resta sempre vostra responsabilità.
            </p>
          </AnimatedSection>

          <ResearchSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* F.4 - Documenti */}
      <section id="documenti" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">F.4</p>
            <h2 className="heading-section mb-4">Lavorare con documenti</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              Upload di PDF, analisi di contratti, estrazione di dati strutturati, creazione di
              presentazioni. L&apos;AI come assistente per la gestione documentale.
            </p>
          </AnimatedSection>

          <DocumentsSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* F.5 - CV */}
      <section id="cv" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">F.5</p>
            <h2 className="heading-section mb-4">Esercizio: Ottimizzare il CV</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              Un CV generico non funziona più: gli ATS filtrano automaticamente. Imparate a creare
              CV personalizzati per ogni candidatura, con l&apos;AI come acceleratore.
            </p>
          </AnimatedSection>

          <CVExerciseSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* F.6 - Cover Letter */}
      <section id="coverletter" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">F.6</p>
            <h2 className="heading-section mb-4">Esercizio: Cover Letter efficaci</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              La cover letter ha un paradosso: molti dicono di non leggerla, ma la sua assenza può
              essere notata. L&apos;AI vi aiuta a scriverne una buona, velocemente.
            </p>
          </AnimatedSection>

          <CoverLetterSection />
        </div>
      </section>

      <div className="section-divider max-w-xl my-4" />

      {/* F.7 - LinkedIn */}
      <section id="linkedin" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="mb-12">
            <p className="text-sm font-mono text-[var(--accent-primary)] mb-2">F.7</p>
            <h2 className="heading-section mb-4">Esercizio: Ottimizzare LinkedIn</h2>
            <p className="body-large text-[var(--text-secondary)] max-w-2xl">
              LinkedIn è spesso il primo posto dove un recruiter vi cerca. Un profilo ottimizzato
              fa la differenza: headline, about, e keyword strategiche.
            </p>
          </AnimatedSection>

          <LinkedInSection />
        </div>
      </section>

      {/* Resources */}
      <section className="py-16 px-6 bg-[var(--bg-elevated)]">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="heading-subsection mb-6">Per approfondire</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-card p-5">
                <h4 className="font-semibold mb-3 text-[var(--color-success)]">Tool AI per la scrittura</h4>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <li>
                    •{' '}
                    <a
                      href="https://chat.openai.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      ChatGPT
                    </a>{' '}
                    — Versatile per scrittura e revisione
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://claude.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Claude
                    </a>{' '}
                    — Ottimo per analisi e ragionamento
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://notebooklm.google"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      NotebookLM
                    </a>{' '}
                    — Per lavorare sui vostri documenti
                  </li>
                </ul>
              </div>

              <div className="glass-card p-5">
                <h4 className="font-semibold mb-3 text-[var(--accent-primary)]">Tool per la ricerca</h4>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <li>
                    •{' '}
                    <a
                      href="https://perplexity.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Perplexity
                    </a>{' '}
                    — Ricerca con citazioni verificabili
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://gemini.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Gemini
                    </a>{' '}
                    — Integrato con Google Search
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://scholar.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Google Scholar
                    </a>{' '}
                    — Per fonti accademiche
                  </li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="glass-card p-5">
                <h4 className="font-semibold mb-3 text-[var(--text-primary)]">Tool per CV e carriera</h4>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <li>
                    •{' '}
                    <a
                      href="https://tealhq.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Teal
                    </a>{' '}
                    — Analisi ATS gratuita
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://jobscan.co"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Jobscan
                    </a>{' '}
                    — Confronta CV e annuncio
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      LinkedIn
                    </a>{' '}
                    — Il profilo che conta
                  </li>
                </ul>
              </div>

              <div className="glass-card p-5">
                <h4 className="font-semibold mb-3 text-[var(--text-primary)]">Tool per presentazioni</h4>
                <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <li>
                    •{' '}
                    <a
                      href="https://gamma.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Gamma.app
                    </a>{' '}
                    — Presentazioni da prompt
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://beautiful.ai"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Beautiful.ai
                    </a>{' '}
                    — Layout automatici
                  </li>
                  <li>
                    •{' '}
                    <a
                      href="https://canva.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Canva
                    </a>{' '}
                    — Magic Design per presentazioni
                  </li>
                </ul>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[var(--border-subtle)]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm text-[var(--text-muted)] mb-4">Fine Modulo F</p>
          <p className="text-[var(--text-secondary)]">
            Prossimo modulo: <strong>G — Immagini, video e audio</strong>
          </p>
        </div>
      </footer>
    </main>
  );
}
