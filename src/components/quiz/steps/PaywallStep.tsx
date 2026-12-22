import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Eye, Moon, TriangleAlert } from 'lucide-react';

const symptoms = [
  'L’argent qui disparaît.',
  'Un corps fatigué sans explication.',
  'Des relations qui ne provoquent que des tensions.',
  'Des opportunités qui passent devant vous sans que vous puissiez les saisir.',
];

const results = [
  'De l’argent qui arrive de manière inattendue',
  'Un soulagement physique et mental presque immédiat',
  'Des relations qui recommencent à s’apaiser',
  'La sensation que « le chemin s’est rouvert »',
];

const PaywallStep = () => {
  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-6"
    >
      <div role="alert" className="mb-6 flex items-center justify-center gap-2 rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-destructive shadow-[0_0_35px_hsl(var(--destructive)/0.1)]">
        <TriangleAlert className="h-4 w-4 shrink-0 animate-pulse" />
        <span className="text-[0.65rem] font-bold uppercase tracking-[0.18em]">Alerte critique · Cycle lunaire</span>
      </div>

      <header className="text-center">
        <Moon className="mx-auto mb-4 h-9 w-9 text-accent" strokeWidth={1.25} />
        <h2 className="font-serif text-[2.15rem] font-semibold leading-[1.04] tracking-[-0.02em] text-foreground text-balance">
          Si votre signe est écrasé par le cycle actuel de la Lune, vous devez lire ceci <span className="text-destructive">MAINTENANT.</span>
        </h2>
      </header>

      <section className="mt-7 rounded-3xl border border-destructive/25 bg-destructive/[0.06] p-5">
        <h3 className="font-serif text-2xl font-semibold leading-tight text-destructive">
          La Lune traverse une phase de blocage brutal.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-foreground/85">
          Elle s’attaque directement à la prospérité, à la santé et aux relations des personnes de votre signe.
        </p>
        <ul className="mt-5 space-y-3">
          {symptoms.map((symptom) => (
            <li key={symptom} className="flex items-start gap-3 text-sm leading-relaxed text-foreground">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive shadow-[0_0_10px_hsl(var(--destructive)/0.55)]" />
              {symptom}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-7 space-y-4 text-[0.95rem] leading-[1.75] text-foreground/85">
        <p><strong className="font-semibold text-foreground">Ce n’est PAS une coïncidence.</strong></p>
        <p>
          C’est le cycle actuel de la Lune qui exerce une pression sur votre thème. Tant que vous ne neutralisez pas ce blocage, la situation risque d’empirer.
        </p>
        <p>Mais il existe une issue.</p>
      </section>

      <section className="glass-panel relative mt-7 overflow-hidden rounded-3xl p-6 text-center">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent" />
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-accent glow-teal">
          <Eye className="h-7 w-7" strokeWidth={1.35} />
        </div>
        <p className="step-kicker">LE GUIDE POUR INVERSER LE CYCLE</p>
        <h3 className="font-serif text-3xl font-semibold text-accent">L’Œil qui Voit Tout</h3>
        <p className="mt-4 text-sm leading-[1.75] text-foreground/85">
          Le guide complet qui révèle exactement ce que la Lune fait à votre signe en ce moment — et comment inverser ce processus avec des rituels, des prières, des bains et des pratiques puissantes qui restaurent la prospérité, protègent la santé et réalignent les relations.
        </p>
        <div className="my-5 h-px bg-border/70" />
        <p className="text-sm font-semibold leading-relaxed text-foreground">
          Ce n’est pas « un contenu spirituel de plus ».<br />
          <span className="text-accent">C’est l’antidote direct au blocage que vous vivez.</span>
        </p>
      </section>

      <section className="mt-8">
        <h3 className="text-center font-serif text-2xl font-semibold text-foreground">
          Ceux qui l’ont déjà appliqué témoignent :
        </h3>
        <ul className="mt-5 space-y-3">
          {results.map((result) => (
            <li key={result} className="flex items-start gap-3 rounded-2xl border border-primary/15 bg-primary/[0.055] p-4 text-sm leading-relaxed text-foreground/90">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Check className="h-3 w-3" strokeWidth={2.5} />
              </span>
              {result}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8 space-y-4 text-[0.95rem] leading-[1.75] text-foreground/85">
        <p>
          Si vous continuez à ignorer ce que la Lune fait à votre signe, vous continuerez à en payer le prix.
        </p>
        <p className="font-medium text-foreground">
          Si vous choisissez L’Œil qui Voit Tout maintenant, vous coupez ce cycle à la racine.
        </p>
      </section>

      <div className="mt-8 text-center">
        <p className="font-serif text-2xl font-semibold leading-tight text-accent">
          Accès immédiat.<br />Résultat rapide. Sans détour.
        </p>
        <a
          href="https://meusiteexemplo.com"
          className="group mt-6 flex min-h-16 w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-4 text-center text-sm font-bold uppercase leading-snug tracking-[0.04em] text-accent-foreground shadow-[0_14px_45px_hsl(var(--accent)/0.2)] transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
        >
          Je libère mon signe maintenant
          <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          Cliquez maintenant et libérez votre signe du blocage de la Lune.
        </p>
      </div>
    </motion.article>
  );
};

export default PaywallStep;
