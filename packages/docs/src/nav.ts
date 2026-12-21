const foundations = ['tokens', 'typography', 'icon', 'visually-hidden'];

export type NavGroup = {
  title: string;
  names: string[];
};

export const groupNames = (names: string[]): NavGroup[] => [
  {
    title: '기초',
    names: names.filter((name) => foundations.includes(name)),
  },
  {
    title: '컴포넌트',
    names: names.filter((name) => !foundations.includes(name)),
  },
];
