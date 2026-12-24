import type { ComponentType } from 'react';
import type { ContentsItem } from '@/components/case-study/ContentsRail';
import { BiasDetection } from './bias-detection';
import { Heineken } from './heineken';
import { Testamy } from './testamy';

type CaseStudy = {
  slug: string;
  /** Used for the browser tab and the next/previous links. */
  title: string;
  description: string;
  Content: ComponentType;
  contents: ContentsItem[];
};

/** The order here sets the next/previous links. The last one loops back to the first. */
export const caseStudies: CaseStudy[] = [
  {
    slug: 'testamy',
    title: 'Building candidate trust in AI-powered recruitment',
    description: 'Led the design of an AI recruitment platform that balances hiring efficiency with candidate trust, transparency and control.',
    Content: Testamy,
    contents: [
      { id: 'overview', label: 'Overview' },
      { id: 'challenge', label: 'The challenge' },
      { id: 'decisions', label: 'Design decisions', children: [
        { id: 'intent', label: 'Intent, not internal systems' },
        { id: 'ai-assists', label: 'AI assists, humans decide' },
        { id: 'clarity', label: 'Clarity over uncertainty' },
        { id: 'value', label: 'Value beyond the application' },
      ] },
      { id: 'experience', label: 'Product experience' },
      { id: 'reflection', label: 'Reflection' },
    ],
  },
  {
    slug: 'bias-detection',
    title: 'Tackling bias in job advertisements through AI',
    description: 'A tool that flags potentially exclusionary language in job adverts, explains why, and suggests alternatives.',
    Content: BiasDetection,
    contents: [
      { id: 'overview', label: 'Overview' },
      { id: 'challenge', label: 'The challenge' },
      { id: 'process', label: 'How I worked' },
      { id: 'decisions', label: 'Design decisions', children: [
        { id: 'context', label: 'Context, not keywords' },
        { id: 'improvement', label: 'Improvement, not blame' },
        { id: 'explainable', label: 'Explainable recommendations' },
        { id: 'assistant', label: 'An assistant, not an authority' },
      ] },
      { id: 'testing', label: 'What testing showed' },
      { id: 'changes', label: 'What I changed after testing' },
      { id: 'reflection', label: 'Reflection' },
    ],
  },
  {
    slug: 'heineken',
    title: 'Helping engineers prevent unplanned production downtime',
    description: 'How predictive maintenance systems could communicate risk, make uncertainty visible and support engineering judgement under pressure.',
    Content: Heineken,
    contents: [
      { id: 'overview', label: 'Overview' },
      { id: 'challenge', label: 'The challenge' },
      { id: 'decisions', label: 'Design decisions', children: [
        { id: 'attention', label: 'Attention, not volume' },
        { id: 'alerts', label: 'Not every alert is equal' },
        { id: 'understanding', label: 'Understanding, not warnings' },
        { id: 'action', label: 'From monitoring to action' },
      ] },
      { id: 'oversight', label: 'Human oversight' },
      { id: 'experience', label: 'Product experience' },
      { id: 'impact', label: 'Impact' },
      { id: 'reflection', label: 'Reflection' },
    ],
  },
];
