import { Check } from 'lucide-react';

type ArchitecturePipelineProps = { architecture: string; live?: boolean; compact?: boolean };

// "A → B → C" renders as nodes that light up one after another (see .pipe-* in index.css);
// anything else stays a plain text block.
export function ArchitecturePipeline({ architecture, live = false, compact = false }: ArchitecturePipelineProps) {
  if (!architecture.includes('→')) {
    return (
      <div className="rounded-xl border border-sky-500/20 bg-sky-500/[0.06] p-4 text-slate-700 dark:text-slate-300" data-architecture-kind="text">
        {architecture}
      </div>
    );
  }

  const steps = architecture.split('→').map((step) => step.trim());
  return (
    <ol
      role="img"
      aria-label={architecture}
      className={`pipe ${live ? 'pipe-live' : ''} ${compact ? 'pipe-compact' : ''}`}
      data-architecture-kind="pipeline"
    >
      {steps.map((step, index) => (
        <li key={`${step}-${index}`} className="pipe-step" style={{ ['--n' as string]: index }}>
          <span className="pipe-node">
            <span aria-hidden="true" className="pipe-check"><Check className="h-2.5 w-2.5" strokeWidth={3.5} /></span>
            {step}
          </span>
          {index < steps.length - 1 && <span aria-hidden="true" className="pipe-link" />}
        </li>
      ))}
    </ol>
  );
}
