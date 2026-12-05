import type { ContentKind } from './content.ts';

export const contentSections: Record<
  ContentKind,
  {
    id: ContentKind;
    title: string;
    intro: string;
    empty: string;
    path: string;
    allLabel: string;
  }
> = {
  writing: {
    id: 'writing',
    title: 'Writing',
    intro:
      'Every week I explore a corner of UX and write down what I find, like A/B testing, keeping users coming back, and making checkout fast.',
    empty: 'The first post is on its way.',
    path: '/writing',
    allLabel: 'All posts',
  },
  lab: {
    id: 'lab',
    title: 'UI lab',
    intro:
      'Small UI experiments with 3D, animation and effects. I build them to learn how they work, and share the code.',
    empty: 'The first experiment is on its way.',
    path: '/lab',
    allLabel: 'All experiments',
  },
};
