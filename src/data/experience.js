export const workExperience = [
  {
    id: 'satelcom',
    label: 'Satelcom Perú',
    current: true,
    tags: [],
  },
  {
    id: 'yointi',
    label: 'Yointi LATAM',
    tags: ['Angular', 'Laravel', 'Livewire', 'MySQL'],
  },
  {
    id: 'vexa',
    label: 'VEXA',
    current: true,
    tags: ['React', 'Python', 'Django'],
    link: 'https://vexa.space',
  },
];

export const hackathons = [
  {
    id: 'nutricred',
    label: 'NutriCRED',
    tags: [],
  },
  {
    id: 'motiviza',
    label: 'Motiviza+',
    tags: [],
  },
];

export const experience = [...workExperience, ...hackathons];
