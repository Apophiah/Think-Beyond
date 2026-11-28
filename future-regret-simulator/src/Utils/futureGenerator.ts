// ============================================================
// Future Generator – template-based story engine
// 15+ templates per type, score-modulated by decision params
// ============================================================

import type { Decision, Future, Futures, Insights } from '../types';

// ─── Helpers ───────────────────────────────────────────────

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function interp(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}

interface Template {
  title: string;
  story: string;
  emotion: string;
  baseScore: number;
}

// ─── SUCCESS TEMPLATES (16) ────────────────────────────────

const SUCCESS: Template[] = [
  {
    title: 'The Breakthrough',
    story: 'What felt like a gamble became the defining moment of your life. Within {horizon} years your decision unlocked a chain of opportunities you could never have predicted. Early adopters rallied around your vision, clients came knocking, and the momentum became self-sustaining. You didn\'t just succeed — you redefined what success looked like in your field.',
    emotion: 'Triumphant',
    baseScore: 88,
  },
  {
    title: 'The Steady Climb',
    story: 'You moved carefully, one step at a time, and {horizon} years later you stand on solid ground. The path was not glamorous, but the results were undeniable. Revenue grew steadily, your reputation quietly became legendary, and you built a life that others envied for its balance and clarity.',
    emotion: 'Fulfilled',
    baseScore: 76,
  },
  {
    title: 'The Empire Builder',
    story: 'With resources behind you and conviction in your chest, you built something remarkable over {horizon} years. What started as a bold idea expanded into a full operation — a team, a brand, a movement. People now reference your work as the benchmark. You built an empire, brick by brick.',
    emotion: 'Proud',
    baseScore: 93,
  },
  {
    title: 'The Quiet Victory',
    story: 'You never sought the spotlight, but {horizon} years later the results speak for themselves. A lean, profitable operation. Loyal clients. Stress levels lower than ever. This decision turned out to be the best investment of your life — not in money, but in peace of mind.',
    emotion: 'Content',
    baseScore: 80,
  },
  {
    title: 'The Phoenix Rise',
    story: 'The first year was brutal — filled with doubt and setbacks. But you refused to quit. By year {horizon} the phoenix had risen: stronger, wiser, and more focused than ever. The struggle forged a resilience that became your greatest competitive advantage.',
    emotion: 'Resilient',
    baseScore: 85,
  },
  {
    title: 'The Market Leader',
    story: 'You entered at exactly the right time with exactly the right mindset. {horizon} years later your name is synonymous with excellence in your niche. Competitors study your moves, newcomers dream of collaborating with you, and you control your destiny completely.',
    emotion: 'Dominant',
    baseScore: 91,
  },
  {
    title: 'The Lifestyle Win',
    story: 'Success for you was never about money — it was about freedom. {horizon} years after the decision, you have it all. Work-life integration is seamless, your income far exceeds your needs, and you wake every morning genuinely excited to do what you do.',
    emotion: 'Free',
    baseScore: 79,
  },
  {
    title: 'The Network Effect',
    story: 'Every connection made in the first year multiplied exponentially over {horizon} years. Each relationship opened three more doors. By the time you looked back, your network had become your most valuable asset — far outweighing any product or service.',
    emotion: 'Connected',
    baseScore: 84,
  },
  {
    title: 'The Late Bloomer',
    story: 'The first few years were painfully slow. People doubted you. You doubted yourself. But something kept you going — a quiet conviction. By year {horizon} everything clicked. The late start meant nothing compared to the lasting foundation you\'d built.',
    emotion: 'Vindicated',
    baseScore: 74,
  },
  {
    title: 'The Bold Bet That Paid Off',
    story: 'Everyone said it was too risky. {horizon} years of disciplined execution proved them all wrong. The bold bet paid off spectacularly — not just financially, but in credibility, confidence, and the sheer joy of proving that calculated risk-taking is a learnable skill.',
    emotion: 'Vindicated',
    baseScore: 90,
  },
  {
    title: 'The Compound Effect',
    story: 'Small wins, stacked daily, over {horizon} years. No single dramatic moment — just relentless consistency that compounded into something extraordinary. Your bank account, your reputation, and your sense of self grew in perfect parallel.',
    emotion: 'Grateful',
    baseScore: 83,
  },
  {
    title: 'The Community Builder',
    story: 'You built more than a business — you built a community. Over {horizon} years, loyal followers became collaborators, critics became advocates. The community you nurtured generated opportunities that no advertising budget could have bought.',
    emotion: 'Inspired',
    baseScore: 81,
  },
  {
    title: 'The Industry Disruptor',
    story: 'You didn\'t just enter the market — you rearranged it. {horizon} years after your decision, the industry looks fundamentally different. Legacy players adapted to survive. You made the rules they had to adapt to.',
    emotion: 'Revolutionary',
    baseScore: 95,
  },
  {
    title: 'The Sustainable Success',
    story: 'You built something that lasts. {horizon} years later your venture is profitable, scalable, and deeply aligned with your values. You turned down quick exits and flashy pivots, betting on long-term sustainability — and it made all the difference.',
    emotion: 'Secure',
    baseScore: 78,
  },
  {
    title: 'The Creative Triumph',
    story: 'Your work became art. What started as a practical decision evolved over {horizon} years into a true calling. The creative vision you brought earned you a reputation that transcended your industry. You are now considered a master of your craft.',
    emotion: 'Inspired',
    baseScore: 87,
  },
  {
    title: 'The Redemption Arc',
    story: 'Against all odds and early failures, you turned the narrative completely around. {horizon} years of grit, learning, and reinvention transformed a stumbling start into a story of remarkable recovery and eventual dominance. The redemption itself became your brand.',
    emotion: 'Triumphant',
    baseScore: 86,
  },
];

// ─── FAILURE TEMPLATES (16) ───────────────────────────────

const FAILURE: Template[] = [
  {
    title: 'The Slow Drain',
    story: 'It didn\'t fail overnight — that\'s what made it so painful. Over {horizon} years resources quietly drained away. Each month brought a new justification to keep going, but the momentum never came. By the time you stopped, the emotional and financial cost was staggering.',
    emotion: 'Exhausted',
    baseScore: 18,
  },
  {
    title: 'The Overreach',
    story: 'You aimed too high, too fast, with too few resources. The vision was right but the execution crumbled under pressure. {horizon} years later you\'re rebuilding from scratch — wiser, more humbled, and carrying lessons no business school could have taught.',
    emotion: 'Humbled',
    baseScore: 22,
  },
  {
    title: 'The Market Crash',
    story: 'You did everything right — and then the market shifted beneath your feet. Forces entirely outside your control dismantled what you\'d built over {horizon} years. The timing was catastrophic. Even your best work couldn\'t survive this storm.',
    emotion: 'Defeated',
    baseScore: 25,
  },
  {
    title: 'The Burnout Collapse',
    story: 'You poured everything into it — every hour, every relationship, every dollar. For the first {horizon} years it seemed to be working. Then your body and mind gave out simultaneously. Rebuilding your health became the only priority.',
    emotion: 'Broken',
    baseScore: 15,
  },
  {
    title: 'The Wrong Bet',
    story: 'The assumptions you started with turned out to be false. Over {horizon} years each new data point confirmed the original premise was flawed. Pivoting only delayed the inevitable. The wrong bet, placed confidently, still costs everything.',
    emotion: 'Regretful',
    baseScore: 20,
  },
  {
    title: 'The Missed Window',
    story: 'The opportunity existed — you just didn\'t move fast enough. By the time your offering was ready, competitors had claimed the space. {horizon} years of development produced something excellent but irrelevant. Timing proved more important than quality.',
    emotion: 'Frustrated',
    baseScore: 28,
  },
  {
    title: 'The Capital Crisis',
    story: 'The runway ran out before the revenue arrived. No matter how compelling the pitch, how solid the product — without capital, nothing moves. {horizon} years of struggle against a cash flow problem ended in the hardest way possible.',
    emotion: 'Defeated',
    baseScore: 17,
  },
  {
    title: 'The Partnership Collapse',
    story: 'What started as a promising collaboration turned into the ultimate liability. {horizon} years in, the partnership fractured — disputes over direction, values, and equity destroyed what should have been a force multiplier.',
    emotion: 'Betrayed',
    baseScore: 21,
  },
  {
    title: 'The Technical Debt Avalanche',
    story: 'Shortcuts taken early accumulated into an avalanche. By year {horizon} the product was barely functional under the weight of its own debt. Rebuilding would cost more than starting fresh. Confidence had masked a structural rot.',
    emotion: 'Overwhelmed',
    baseScore: 23,
  },
  {
    title: 'The Competitive Crush',
    story: 'A well-funded competitor entered your space and systematically dismantled your market share. {horizon} years of careful building collapsed in a fraction of that time. You couldn\'t match their resources and underestimated their aggression.',
    emotion: 'Outmatched',
    baseScore: 26,
  },
  {
    title: 'The Health Toll',
    story: 'The cost wasn\'t financial — it was physical. {horizon} years of relentless pressure quietly destroyed your health. The success metrics looked acceptable on paper, but your body had been sending signals you ignored. The failure arrived as a diagnosis.',
    emotion: 'Alarmed',
    baseScore: 19,
  },
  {
    title: 'The Endless Pivot',
    story: 'You pivoted, then pivoted again, then again. Each pivot seemed logical at the time. But after {horizon} years of chasing the right model, the team and even you had lost faith. A venture that pivots endlessly eventually loses everyone.',
    emotion: 'Lost',
    baseScore: 24,
  },
  {
    title: 'The Talent Drought',
    story: 'You could see the vision clearly, but couldn\'t build the team to execute it. Over {horizon} years, key hires underdelivered, departures created crises, and the culture never solidified. A great idea suffocated under a chronic inability to attract the right people.',
    emotion: 'Frustrated',
    baseScore: 27,
  },
  {
    title: 'The Regulatory Wall',
    story: 'You didn\'t account for the regulatory environment — and it cost you everything. Compliance costs, licensing delays, and legal challenges consumed resources for {horizon} years without resolution. The law proved an immovable object against your unstoppable ambition.',
    emotion: 'Stifled',
    baseScore: 22,
  },
  {
    title: 'The Isolation Trap',
    story: 'The decision required stepping away from your support network, and the isolation became catastrophic. Without trusted advisors, decisions grew increasingly disconnected from reality. After {horizon} years of lone-wolf pursuit, the blindspots had accumulated into collapse.',
    emotion: 'Isolated',
    baseScore: 16,
  },
  {
    title: 'The Vision Without Execution',
    story: 'The idea was brilliant — everyone agreed. But vision without systems produces nothing. {horizon} years of inspired ideas with poor follow-through created a trail of half-built monuments. The gap between imagination and implementation was never bridged.',
    emotion: 'Unfulfilled',
    baseScore: 21,
  },
];

// ─── REGRET TEMPLATES (16) ────────────────────────────────

const REGRET: Template[] = [
  {
    title: 'The Road Not Taken',
    story: 'You made the safe choice, and it worked — by conventional measures. But {horizon} years later, the other path still haunts you. At dinner parties, in quiet moments before sleep, you wonder: what if? The regret isn\'t about failure. It\'s about the life you never tried to live.',
    emotion: 'Wistful',
    baseScore: 42,
  },
  {
    title: 'The Sacrificed Relationships',
    story: 'You succeeded professionally, but the personal cost became undeniable {horizon} years later. The relationships you deprioritized didn\'t wait. Friendships faded, family became strangers, and the loneliness at the top felt nothing like the triumphant isolation you\'d imagined.',
    emotion: 'Lonely',
    baseScore: 38,
  },
  {
    title: 'The Almost Success',
    story: 'You came agonizingly close. {horizon} years later you can still see the exact moment when things could have turned. A different hire, a different pitch, a different call on that one Tuesday afternoon. The regret isn\'t about failure — it\'s about the millimeters between you and victory.',
    emotion: 'Aching',
    baseScore: 45,
  },
  {
    title: 'The Wasted Prime Years',
    story: 'The decision consumed your prime years — your 30s, your 40s — and what you built during that time didn\'t compound the way you\'d hoped. {horizon} years later you feel the weight of that opportunity cost. Energy and creativity were spent returning less than they were worth.',
    emotion: 'Heavy',
    baseScore: 35,
  },
  {
    title: 'The Financial Wound',
    story: 'The financial risk materialized in the worst possible way. {horizon} years later you\'re still recovering — both financially and psychologically. The decision wasn\'t wrong in theory, but the stakes meant failure left you exposed in ways you hadn\'t fully accounted for.',
    emotion: 'Burdened',
    baseScore: 33,
  },
  {
    title: 'The Identity Loss',
    story: 'The pursuit required you to become someone you didn\'t want to be. {horizon} years later you look in the mirror and struggle to recognize yourself. The ambition was real, but the price was your sense of self — compromised values, abandoned principles, persistent shame.',
    emotion: 'Lost',
    baseScore: 30,
  },
  {
    title: 'The Compromise Path',
    story: 'You chose the middle ground — neither the bold leap nor the firm stay. {horizon} years later the compromise feels like the worst of both worlds. You have some of what you wanted, none of what you dreamed, and a persistent sense that you played it too safe.',
    emotion: 'Dissatisfied',
    baseScore: 40,
  },
  {
    title: 'The Missed Experiences',
    story: 'While you were building and grinding, life was happening. {horizon} years passed in a blur of work and pressure. The moments you missed — the trips untaken, the celebrations unattended, the mornings unshared — cannot be recovered. Success arrived in an empty room.',
    emotion: 'Hollow',
    baseScore: 37,
  },
  {
    title: 'The Comparison Trap',
    story: '{horizon} years later you find yourself measuring every outcome against a version of events that never happened. You compare your reality to others\' highlights, to your original projections. The comparison is relentless, and it poisons your actual achievements.',
    emotion: 'Envious',
    baseScore: 43,
  },
  {
    title: 'The Unfulfilled Potential',
    story: 'The talent was never in question — everyone could see it. But {horizon} years after the decision you haven\'t come close to expressing what you were capable of. The compromises and cautious moves added up to a career that\'s solid but not extraordinary.',
    emotion: 'Frustrated',
    baseScore: 41,
  },
  {
    title: 'The Late Clarity',
    story: 'It took {horizon} years to understand what you were actually optimizing for — and by then, significant course-correction was impossible. You\'d built a life around metrics that turned out not to matter to you, while neglecting the things that did.',
    emotion: 'Enlightened',
    baseScore: 36,
  },
  {
    title: 'The Relationship Cost',
    story: 'The pressure didn\'t just cost you sleep — it cost you the partnership. {horizon} years later you mourn not just what was lost, but what could have grown together. The decision asked both of you to sacrifice, but only one could sustain it indefinitely.',
    emotion: 'Grieving',
    baseScore: 32,
  },
  {
    title: 'The Health Regret',
    story: 'You treated your body as an inexhaustible resource. {horizon} years later the bill has arrived. Chronic conditions and years of neglect have compounded into a physical reality you can\'t outrun. The regret isn\'t in the decision — it\'s in the way you executed it.',
    emotion: 'Sobered',
    baseScore: 29,
  },
  {
    title: 'The Complacency Regret',
    story: 'You chose stability, and stability delivered everything it promised — which turned out to be less than you needed. {horizon} years of comfort produced a life that\'s fine, but never great. You traded your ceiling for a very safe floor.',
    emotion: 'Unsatisfied',
    baseScore: 44,
  },
  {
    title: 'The Unspoken Regret',
    story: 'You never told anyone how much you regret it. Outwardly the decision looks defensible, even successful. But privately, {horizon} years later, you carry the weight of a choice that never truly aligned with who you are. The gap between the life you present and the one you wish for is your heaviest burden.',
    emotion: 'Suppressed',
    baseScore: 34,
  },
  {
    title: 'The Dream Deferred',
    story: 'The dream didn\'t die — it just got postponed. And postponed. And postponed again. {horizon} years later it\'s still waiting, smaller now, covered in the dust of practical compromises and reasonable excuses. You\'re not sure if it\'s still possible, and that uncertainty is its own kind of grief.',
    emotion: 'Wistful',
    baseScore: 39,
  },
];

// ─── UNEXPECTED TEMPLATES (16) ───────────────────────────

const UNEXPECTED: Template[] = [
  {
    title: 'The Pivot That Became Your Purpose',
    story: 'The original plan failed, but the failure revealed something unexpected: a problem worth solving that you\'d never considered. {horizon} years later you\'re doing work you never imagined — and it\'s the most meaningful thing you\'ve ever done. The pivot wasn\'t a retreat. It was a revelation.',
    emotion: 'Amazed',
    baseScore: 77,
  },
  {
    title: 'The Failure That Freed You',
    story: 'When it collapsed, you felt destroyed. But {horizon} years later you understand that the collapse was the best thing that could have happened. It cleared the path for something far better suited to who you actually are. The freedom on the other side of failure turned out to be extraordinary.',
    emotion: 'Liberated',
    baseScore: 72,
  },
  {
    title: 'The Detour That Became the Destination',
    story: 'A detour in year two sent you in an entirely different direction. At first it felt like failure. {horizon} years later the detour is the whole story — the main plot, not the sidebar. What you originally planned seems laughably small compared to where the unexpected path led.',
    emotion: 'Surprised',
    baseScore: 80,
  },
  {
    title: 'The Accidental Discovery',
    story: 'Trying to solve one problem, you accidentally solved a different — bigger — one. {horizon} years later the accidental discovery is the foundation of everything. You didn\'t plan it. You didn\'t predict it. It found you, and you had the wisdom to recognize it.',
    emotion: 'Astonished',
    baseScore: 85,
  },
  {
    title: 'The Side Project Takeover',
    story: 'The main project struggled, but a side experiment exploded. {horizon} years after your original decision, the side project is everything — the main event, the revenue driver, the source of meaning. You never saw it coming, but you\'re profoundly grateful it arrived.',
    emotion: 'Delighted',
    baseScore: 78,
  },
  {
    title: 'The Life Redesign',
    story: 'The decision forced a complete redesign of your life — location, relationships, identity, values. The redesign was disorienting at first. But {horizon} years later you inhabit a version of yourself that feels radically more authentic than the person who made the original decision.',
    emotion: 'Transformed',
    baseScore: 74,
  },
  {
    title: 'The Unexpected Mentor',
    story: 'A chance encounter in year one brought a mentor whose guidance changed everything. Over {horizon} years their network, perspective, and belief in you compounded into a transformation you could never have manufactured deliberately. Some gifts can\'t be planned.',
    emotion: 'Grateful',
    baseScore: 76,
  },
  {
    title: 'The Industry That Reinvented Itself',
    story: 'The industry you entered collapsed and reinvented itself — twice — in {horizon} years. Rather than being destroyed by the disruption, you rode each wave by staying curious and adaptive. The world didn\'t stay still, and neither did you.',
    emotion: 'Adaptive',
    baseScore: 73,
  },
  {
    title: 'The Health Wake-Up Call',
    story: 'A health crisis forced everything to stop. In the pause, clarity arrived. {horizon} years after your original decision, your life looks completely different — not because of strategy, but because a wake-up call reordered your priorities in a way no planning could have achieved.',
    emotion: 'Renewed',
    baseScore: 69,
  },
  {
    title: 'The Global Opportunity',
    story: 'A connection made in year three opened a door to an entirely different market — halfway around the world. {horizon} years later your work is international, your perspective is global, and the opportunities you navigate now would have seemed like science fiction to the person who made the original decision.',
    emotion: 'Expansive',
    baseScore: 82,
  },
  {
    title: 'The Family First Revelation',
    story: 'The pressure forced a family crisis, and the family crisis forced a reckoning. {horizon} years later your priorities are fundamentally reordered. Work still matters, but it no longer dominates. The revelation — that relationships are the only real currency — arrived the hard way but arrived completely.',
    emotion: 'Grounded',
    baseScore: 70,
  },
  {
    title: 'The Skill Transformation',
    story: 'In trying to execute your plan, you were forced to develop capabilities you never expected to need. {horizon} years later those unexpected skills are your greatest professional asset. The specific plan failed, but the growth it demanded succeeded beyond all expectations.',
    emotion: 'Capable',
    baseScore: 75,
  },
  {
    title: 'The Collaboration Surprise',
    story: 'A competitor became a collaborator. An adversary became an ally. {horizon} years of unexpected partnerships reshaped what you\'d built into something neither party could have created alone. The collaboration surprised everyone, including both of you.',
    emotion: 'Curious',
    baseScore: 79,
  },
  {
    title: 'The Location Change',
    story: 'Chasing the opportunity took you somewhere new — a city, a country, a community — and the place itself changed you. {horizon} years later the geography is inseparable from the story. Who you\'ve become is partly a product of where you ended up.',
    emotion: 'Rooted',
    baseScore: 71,
  },
  {
    title: 'The Purpose Discovery',
    story: 'You were looking for success. You found purpose instead. {horizon} years after your decision, the work you do carries a meaning that transcends income or recognition. You didn\'t plan to care this deeply — but the decision put you in proximity to something that mattered, and it changed everything.',
    emotion: 'Called',
    baseScore: 83,
  },
  {
    title: 'The Reinvention',
    story: 'Halfway through, you became a completely different person than the one who started. {horizon} years later you can barely connect the original decision to the life you\'re living. The reinvention wasn\'t planned — it emerged, layer by layer, from confronting unexpected challenges with unexpected honesty.',
    emotion: 'Reborn',
    baseScore: 76,
  },
];

// ─── Score modifier based on decision parameters ──────────

function scoreModifier(
  decision: Decision,
  type: 'success' | 'failure' | 'regret' | 'unexpected'
): number {
  const { riskTolerance: r, confidence: c, resources: res } = decision;
  switch (type) {
    case 'success':
      return (c - 5) * 0.9 + (res - 5) * 0.7 + (r - 5) * 0.2;
    case 'failure':
      return -((c - 5) * 0.5) - (res - 5) * 0.8 - (r - 5) * 0.3;
    case 'regret':
      return (r - 5) * 0.3 - (c - 5) * 0.1;
    case 'unexpected':
      return (r - 5) * 0.4;
    default:
      return 0;
  }
}

// ─── Main export ──────────────────────────────────────────

/**
 * Generate four future scenarios based on the user's decision.
 * Templates are randomly selected from a pool and score-adjusted.
 */
export function generateFutures(decision: Decision): Futures {
  const { horizon } = decision;

  function buildFuture(
    pool: Template[],
    type: 'success' | 'failure' | 'regret' | 'unexpected'
  ): Future {
    // Shuffle pool and pick from the first 5 candidates
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const template = pick(shuffled.slice(0, 5));
    const rawScore = template.baseScore + scoreModifier(decision, type);
    const score = Math.min(100, Math.max(0, Math.round(rawScore)));
    return {
      title: template.title,
      story: interp(template.story, { horizon }),
      emotion: template.emotion,
      score,
    };
  }

  return {
    success: buildFuture(SUCCESS, 'success'),
    failure: buildFuture(FAILURE, 'failure'),
    regret: buildFuture(REGRET, 'regret'),
    unexpected: buildFuture(UNEXPECTED, 'unexpected'),
  };
}

// ─── Letter from Your Future Self ────────────────────────

/**
 * Generate a personalised letter based on the chosen future type.
 */
export function generateFutureLetter(
  decision: Decision,
  chosen: string
): string {
  const { horizon, title } = decision;

  const letters: Record<string, string> = {
    success: `Dear Present Me,\n\nI'm writing this ${horizon} ${horizon === 1 ? 'year' : 'years'} from now, and I want you to know — it worked.\n\nThe decision you're wrestling with, "${title}", you made the right call. Not because everything went perfectly — the early months were harder than you're imagining. The doubt was louder. The setbacks were more frequent. But the commitment was unshakeable.\n\nHere's what I want you to remember: confidence without action is just fantasy. The moment you started, you became someone who acts on belief rather than waits for certainty. That shift alone changed everything that followed.\n\nDon't let anyone talk you out of it.\n\nWith hard-won love,\nYour Future Self`,

    failure: `Dear Present Me,\n\nI'm writing to you from ${horizon} ${horizon === 1 ? 'year' : 'years'} into the future, and I won't lie to you — the path ahead is harder than you think.\n\n"${title}" doesn't unfold the way you're hoping. And that truth cost me a great deal before I made peace with it.\n\nBut here's what I need you to hear: the failure is survivable. More than survivable — it is, eventually, generative. The person you become from going through it is someone I'm quietly proud of in ways I couldn't have predicted from where you stand now.\n\nThe thing I'd change isn't the decision. It's the stubbornness. Know when to let go earlier. Your resilience is real, but it's not limitless. Protect it fiercely.\n\nWith compassion across time,\nYour Future Self`,

    regret: `Dear Present Me,\n\nI'm coming to you from ${horizon} ${horizon === 1 ? 'year' : 'years'} ahead, and I want to be honest with you in a way I wasn't honest with myself.\n\nThe way you handle "${title}" leaves a mark. Not a fatal one — but a persistent one. You carry it quietly. You get good at pretending it doesn't weigh anything.\n\nThe thing I most wish I could change is not the outcome. It's that I never fully committed either way. I was cautious when I should have been bold, and bold when I should have been still. The half-measures cost more than full measures would have.\n\nIf I could stand next to you right now: choose completely. Whatever you choose, choose it with everything you have. The regret isn't in the choice. It's in the way I made it.\n\nWith honesty and hard love,\nYour Future Self`,

    unexpected: `Dear Present Me,\n\nYou're not going to believe what's waiting for you on the other side of this decision.\n\nI know you're trying to predict how "${title}" unfolds. I remember the spreadsheets, the conversations with people who gave you confident, useless advice. None of it prepared me for what actually happened.\n\nThe path ${horizon} ${horizon === 1 ? 'year' : 'years'} from now doesn't look like anything you're modelling. And that is the best news I can give you.\n\nYour plans are the scaffolding, not the building. They get you moving. The real destination reveals itself in motion. Stay curious. Stay open. The opportunities worth having will find you once you're moving — but only if you haven't locked yourself into a single story about how this ends.\n\nThe best chapters haven't been written yet.\n\nWith wonder,\nYour Future Self`,
  };

  return letters[chosen] ?? letters['unexpected'];
}

// ─── Offline insights (used when AI is unavailable) ───────

/**
 * Rule-based takeaways from the three sliders, so offline results
 * still come with something practical to act on.
 */
export function buildLocalInsights(decision: Decision): Insights {
  const { riskTolerance: r, confidence: c, resources: res, horizon } = decision;
  const years = `${horizon} ${horizon === 1 ? 'year' : 'years'}`;
  const keyFactors: string[] = [];
  const nextSteps: string[] = [];
  const warningSigns: string[] = [];

  if (res <= 4) {
    keyFactors.push('Your resources are limited, so running out of money or time is the biggest risk.');
    nextSteps.push('Work out how many months you can keep going and set a clear checkpoint before you reach it.');
    warningSigns.push('Spending your safety net faster than planned.');
  } else {
    keyFactors.push('You have a reasonable cushion of resources, which buys time to learn and adjust.');
    nextSteps.push('Decide in advance how much of your resources you are willing to put in.');
  }
  if (c <= 4) {
    keyFactors.push('Low confidence can slow you down. Small early wins will matter.');
    nextSteps.push('Pick one small, low-risk step you can finish this week to test the idea.');
    warningSigns.push('Putting off starting because you are waiting to feel ready.');
  } else if (c >= 8) {
    keyFactors.push('Your confidence is high, which helps you act but can hide blind spots.');
    nextSteps.push('Ask someone you trust to list three ways this could go wrong.');
    warningSigns.push('Ignoring honest feedback because it doesn’t fit the plan.');
  } else {
    keyFactors.push('Your confidence is moderate, which is a healthy place to start from.');
  }
  if (r >= 7) {
    keyFactors.push('You are comfortable with risk, so outcomes may swing further in both directions.');
    warningSigns.push('Taking on bigger risks than your resources can absorb.');
  } else if (r <= 3) {
    keyFactors.push('You prefer safety, so the regret path is the one most worth thinking about.');
    warningSigns.push('Staying in a situation only because it feels familiar.');
  }
  nextSteps.push(`Write down what “success” would look like ${years} from now, then review it every three months.`);
  nextSteps.push('Talk to someone who has already made a similar choice.');

  return {
    summary: `Over ${years}, your results will depend most on how carefully you use your resources and how quickly you learn from early setbacks. These pointers come from your slider settings; switch on AI for advice based on your own words.`,
    keyFactors: keyFactors.slice(0, 4),
    nextSteps: nextSteps.slice(0, 4),
    warningSigns: warningSigns.slice(0, 4),
  };
}
