export interface FeedItem {
  id: string;
  title: string;
  body: string;
}

export const FEED_ITEMS: FeedItem[] = Array.from({ length: 8 }, (_, i) => ({
  id: `f${i}`,
  title: `Feed item ${i + 1}`,
  body: `Body text for feed item ${i + 1}.`,
}));

export interface CardItem {
  id: string;
  title: string;
  body: string;
}

export const LIST_CARDS: CardItem[] = Array.from({ length: 12 }, (_, i) => ({
  id: `c${i}`,
  title: `Card ${i + 1}`,
  body: `Body text for card ${i + 1}.`,
}));
