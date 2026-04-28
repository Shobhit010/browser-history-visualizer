export interface Page {
  id: string;
  title: string;
  url: string;
  color: string;
  category: string;
  description: string;
}

export interface NavigationState {
  history: Page[];
  currentIndex: number;
}
