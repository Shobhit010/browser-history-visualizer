import { Page } from './types';

export const MOCK_PAGES: Page[] = [
  {
    id: 'home',
    title: 'Dashboard',
    url: 'https://browser.viz/home',
    color: '#3B82F6',
    category: 'System',
    description: 'The starting point of your visualization journey.'
  },
  {
    id: 'explore',
    title: 'Explore',
    url: 'https://browser.viz/explore',
    color: '#8B5CF6',
    category: 'Search',
    description: 'Discover new paths and branching navigation nodes.'
  },
  {
    id: 'docs',
    title: 'Documentation',
    url: 'https://browser.viz/docs',
    color: '#10B981',
    category: 'Learning',
    description: 'Learn the principles of Stack theory and Browser API.'
  },
  {
    id: 'settings',
    title: 'Preferences',
    url: 'https://browser.viz/settings',
    color: '#64748B',
    category: 'System',
    description: 'Configure your simulation constraints and visual layers.'
  },
  {
    id: 'profile',
    title: 'User Profile',
    url: 'https://browser.viz/user/alex',
    color: '#EC4899',
    category: 'Social',
    description: 'View session data and personalized exploration history.'
  },
  {
    id: 'market',
    title: 'Marketplace',
    url: 'https://browser.viz/market',
    color: '#F59E0B',
    category: 'Commerce',
    description: 'A simulation of heavy data-driven navigation flows.'
  }
];
