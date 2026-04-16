export interface CardData {
  id: string;
  title: string;
  details: string;
}

export interface ColumnData {
  id: string;
  title: string;
  cards: CardData[];
}

export type BoardState = ColumnData[];
