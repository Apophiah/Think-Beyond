// ============================================================
// Export – turn a simulation into a readable Markdown file
// ============================================================

import type { Simulation } from '../types';
import { PATH_META, PATH_ORDER, formatDate, horizonLabel } from './paths';

/** Readable title for both modes */
export function simulationTitle(sim: Pick<Simulation, 'decision'>): string {
  const d = sim.decision;
  if (d.mode === 'life' && !d.title) return `My life in ${horizonLabel(d.horizon).toLowerCase()}`;
  return d.title;
}

export function simulationToMarkdown(sim: Simulation): string {
  const d = sim.decision;
  const out: string[] = [];
  out.push(`# ${simulationTitle(sim)}`, '');
  out.push(`*Simulated ${formatDate(sim.createdAt, true)} · ${horizonLabel(d.horizon)} · ${sim.source === 'ai' ? 'Personalised by AI' : 'Built-in story engine'}*`, '');
  if (d.situation) out.push('## My situation', d.situation, '');
  if (d.description) out.push('## Details', d.description, '');
  out.push(
    `Risk tolerance ${d.riskTolerance}/10 · Confidence ${d.confidence}/10 · Resources ${d.resources}/10${d.age ? ` · Age ${d.age}` : ''}`,
    '',
  );

  out.push('## Four possible futures', '');
  for (const t of PATH_ORDER) {
    const f = sim.futures[t];
    out.push(`### ${PATH_META[t].label}: ${f.title} (${f.score}/100, ${f.emotion})`, '', f.story, '');
    if (f.milestones?.length) {
      for (const m of f.milestones) out.push(`- **${m.when}:** ${m.event}`);
      out.push('');
    }
  }

  const i = sim.insights;
  if (i) {
    out.push('## Insights', '', i.summary, '');
    const list = (title: string, items: string[]) => {
      if (!items.length) return;
      out.push(`**${title}**`, ...items.map((s) => `- ${s}`), '');
    };
    list('What matters most', i.keyFactors);
    list('Next steps', i.nextSteps);
    list('Warning signs', i.warningSigns);
  }

  const r = sim.reflection;
  if (r.chosen) {
    const label = (v: string) => PATH_META[v as keyof typeof PATH_META]?.short ?? v;
    out.push('## My reflection', '');
    out.push(`- Scariest: ${label(r.scariest)}`, `- Most realistic: ${label(r.realistic)}`, `- Would choose: ${label(r.chosen)}`);
    if (r.notes) out.push('', r.notes);
    out.push('');
  }
  if (sim.letter) out.push('## A letter from my future self', '', sim.letter, '');
  out.push('---', 'Made with Future Regret Simulator. This is for reflection, not professional advice.');
  return out.join('\n');
}

/** Trigger a file download in the browser */
export function downloadText(filename: string, text: string) {
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'simulation';
}
