export interface FallacyData {
  id: string;
  name: string;
  definition: string;
  example: string;
  keywords: string[];
}

export const FALLACIES: FallacyData[] = [
  {
    id: 'ad-hominem',
    name: 'Ad Hominem',
    definition:
      'Attacking the person making the argument rather than addressing the argument itself.',
    example:
      "We shouldn't listen to Maya's climate proposal; she failed chemistry last semester.",
    keywords: ['personal attack', 'character assault', 'irrelevant criticism'],
  },
  {
    id: 'strawman',
    name: 'Straw Man',
    definition:
      "Misrepresenting an opponent's argument to make it easier to refute.",
    example:
      'My opponent wants to reduce military spending, which means he wants to leave our country defenseless.',
    keywords: ['misrepresentation', 'exaggerated argument', 'false portrayal'],
  },
  {
    id: 'false-dilemma',
    name: 'False Dilemma',
    definition: 'Presenting only two options when more possibilities exist.',
    example:
      "Either we build new coal plants or we'll have nationwide blackouts.",
    keywords: ['either/or fallacy', 'false dichotomy', 'oversimplification'],
  },
  {
    id: 'slippery-slope',
    name: 'Slippery Slope',
    definition:
      'Arguing that a minor action will inevitably lead to extreme consequences without justification.',
    example:
      'If we allow students to redo assignments, soon nobody will meet deadlines and education standards will collapse.',
    keywords: ['chain reaction', 'domino fallacy', 'exaggerated consequences'],
  },
  {
    id: 'appeal-to-authority',
    name: 'Appeal to Authority',
    definition:
      'Claiming something is true because an authority figure says so, regardless of their expertise.',
    example:
      'Dr. Smith, a famous physicist, says this diet plan is scientifically proven, so it must work.',
    keywords: [
      'false authority',
      'unqualified expert',
      'misplaced credibility',
    ],
  },
  {
    id: 'bandwagon',
    name: 'Bandwagon',
    definition:
      'Arguing something must be true or good because many people believe it.',
    example:
      'Everyone is switching to this new social media platform, so you should too.',
    keywords: ['appeal to popularity', 'herd mentality', 'consensus fallacy'],
  },
  {
    id: 'hasty-generalization',
    name: 'Hasty Generalization',
    definition:
      'Drawing a conclusion based on insufficient or biased evidence.',
    example:
      'Two employees from that company were rude, so all their staff must be unfriendly.',
    keywords: [
      'jumping to conclusions',
      'overgeneralization',
      'small sample size',
    ],
  },
  {
    id: 'post-hoc',
    name: 'Post Hoc',
    definition:
      'Assuming that because one event followed another, the first caused the second.',
    example:
      'The new manager arrived last month, and now sales are down - she must be responsible.',
    keywords: [
      'false cause',
      'coincidence correlation',
      'causal oversimplification',
    ],
  },
  {
    id: 'circular-reasoning',
    name: 'Circular Reasoning',
    definition: 'Using the conclusion as support for its own premise.',
    example:
      'This document is trustworthy because it states it was written by a reliable source.',
    keywords: ['begging the question', 'tautology', 'self-justifying'],
  },
  {
    id: 'appeal-to-ignorance',
    name: 'Appeal to Ignorance',
    definition:
      "Claiming something is true because it hasn't been proven false.",
    example: "No one can prove aliens don't exist, so they must be real.",
    keywords: ['burden of proof', 'lack of evidence', 'unfalsifiability'],
  },
  {
    id: 'red-herring',
    name: 'Red Herring',
    definition:
      'Introducing an irrelevant topic to divert attention from the original issue.',
    example:
      'Why discuss tax policy when we should be talking about the terrible traffic downtown?',
    keywords: ['distraction', 'irrelevant diversion', 'tangential argument'],
  },
  {
    id: 'tu-quoque',
    name: 'Tu Quoque',
    definition: 'Dismissing criticism by accusing the critic of hypocrisy.',
    example:
      "You say I shouldn't use plastic bottles, but I saw you using one yesterday!",
    keywords: ['appeal to hypocrisy', 'whataboutism', 'hypocrisy charge'],
  },
  {
    id: 'false-equivalence',
    name: 'False Equivalence',
    definition: 'Equating two things that are not truly comparable.',
    example:
      "Saying our office is too cold is like complaining about the weather - both are natural phenomena we can't control.",
    keywords: ['false analogy', 'invalid comparison', 'moral equivalence'],
  },
  {
    id: 'appeal-to-emotion',
    name: 'Appeal to Emotion',
    definition: 'Manipulating emotions rather than using valid reasoning.',
    example:
      "If you cared about children's futures, you'd support this education policy.",
    keywords: ['emotional manipulation', 'guilt-tripping', 'fear-mongering'],
  },
  {
    id: 'gamblers-fallacy',
    name: "Gambler's Fallacy",
    definition:
      'Believing past random events affect future probabilities in independent trials.',
    example: 'The coin landed heads five times straight, so tails is due next.',
    keywords: [
      'probability misunderstanding',
      'independent events',
      'randomness error',
    ],
  },
  {
    id: 'genetic-fallacy',
    name: 'Genetic Fallacy',
    definition:
      'Judging something based solely on its origin rather than current merit.',
    example:
      "This management technique came from military training, so it can't work in our office.",
    keywords: ['origin fallacy', 'source bias', 'historical dismissal'],
  },
  {
    id: 'no-true-scotsman',
    name: 'No True Scotsman',
    definition: 'Redefining a category to exclude counterexamples.',
    example:
      "No real environmentalist would ever drive a car - if they do, they're not true environmentalists.",
    keywords: [
      'moving goalposts',
      'special pleading',
      'exclusion redefinition',
    ],
  },
  {
    id: 'loaded-question',
    name: 'Loaded Question',
    definition: 'Asking a question that contains an unjustified assumption.',
    example: 'Have you stopped submitting late reports yet?',
    keywords: ['complex question', 'presupposition', 'trick question'],
  },
  {
    id: 'composition-division',
    name: 'Composition/Division',
    definition:
      'Assuming characteristics of parts apply to the whole (composition), or vice versa (division).',
    example:
      'Each department in this company runs efficiently, so the entire organization must be efficient.',
    keywords: [
      'part-whole confusion',
      'collective error',
      'merological fallacy',
    ],
  },
  {
    id: 'sunk-cost',
    name: 'Sunk Cost',
    definition:
      'Continuing a course of action due to prior investment despite negative outcomes.',
    example:
      "We've spent too much money on this software project to quit now, even though it's failing.",
    keywords: [
      'escalation of commitment',
      'investment bias',
      'throwing good after bad',
    ],
  },
  {
    id: 'texas-sharpshooter',
    name: 'Texas Sharpshooter',
    definition:
      'Selectively focusing on data that supports a hypothesis while ignoring contradictory data.',
    example:
      'Our sales increased in the three states where we ran test ads - never mind the seven where sales fell.',
    keywords: ['cherry-picking', 'data mining', 'confirmation bias'],
  },
  {
    id: 'middle-ground',
    name: 'Middle Ground',
    definition:
      "Assuming a compromise position must be correct because it's moderate.",
    example:
      'Alice says the project needs $100K, Bob says it needs $10K, so $55K must be the right budget.',
    keywords: [
      'false compromise',
      'argument to moderation',
      'golden mean fallacy',
    ],
  },
  {
    id: 'equivocation',
    name: 'Equivocation',
    definition: 'Using ambiguous language to mislead or conceal the truth.',
    example:
      "Our policy promises 'unlimited' data - meaning we limit it only when necessary.",
    keywords: ['semantic ambiguity', 'double meaning', 'wordplay deception'],
  },
  {
    id: 'appeal-to-nature',
    name: 'Appeal to Nature',
    definition:
      'Claiming something is good because it is natural, or bad because it is unnatural.',
    example:
      "This chemical-free cleaning product must be safer because it's natural.",
    keywords: ['naturalistic fallacy', 'nature bias', 'organic appeal'],
  },
  {
    id: 'anecdotal',
    name: 'Anecdotal',
    definition:
      'Using personal experience or isolated examples instead of sound evidence.',
    example:
      "Vaccines cause autism - my neighbor's child got autism after being vaccinated.",
    keywords: [
      'personal testimony',
      'isolated evidence',
      'testimonial fallacy',
    ],
  },
  {
    id: 'moral-licensing',
    name: 'Moral Licensing',
    definition:
      'Assuming past moral behavior justifies current immoral actions.',
    example:
      'I donated to charity last month, so I deserve to take office supplies home today.',
    keywords: [
      'self-justification',
      'ethical offsetting',
      'compensatory behavior',
    ],
  },
  {
    id: 'ambiguity',
    name: 'Ambiguity',
    definition:
      'Using vague or undefined terms to create misleading arguments.',
    example:
      "Our studies show our product is 'up to 50% more effective' - without specifying at what.",
    keywords: ['semantic vagueness', 'weasel words', 'definitional evasion'],
  },
  {
    id: 'false-analogy',
    name: 'False Analogy',
    definition: 'Drawing comparisons between fundamentally dissimilar things.',
    example:
      'Employees are like nails - you need to hit them hard to make them work.',
    keywords: ['faulty comparison', 'weak analogy', 'metaphorical fallacy'],
  },
  {
    id: 'burden-of-proof',
    name: 'Burden of Proof',
    definition: 'Shifting the responsibility to disprove a claim onto others.',
    example:
      "Prove that this investment strategy won't fail - since you can't, we should adopt it.",
    keywords: [
      'shifting responsibility',
      'unfalsifiable claim',
      'argument from ignorance',
    ],
  },
  {
    id: 'fallacy-fallacy',
    name: 'Fallacy Fallacy',
    definition:
      'Assuming a conclusion is false because an argument for it contains a fallacy.',
    example:
      "Mark's proposal contained a slippery slope fallacy, so his entire plan must be invalid.",
    keywords: ['argumentum ad logicam', 'reasoning error', 'invalid dismissal'],
  },
];
