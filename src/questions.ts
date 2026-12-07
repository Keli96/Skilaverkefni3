export type Question = {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
};

export const questions: Question[] = [
  {
    id: 1,
    question: "Hvað heitir höfuðborg Íslands?",
    options: ["Akureyri", "Reykjavík", "Keflavík", "Selfoss"],
    correctIndex: 1,
  },
  {
    id: 2,
    question: "Hvaða pláneta er næst sólinni?",
    options: ["Jörðin", "Mars", "Merkúríus", "Venus"],
    correctIndex: 2,
  },
  {
    id: 3,
    question: "Hversu margar mínútur eru í klukkustund?",
    options: ["30", "45", "60", "90"],
    correctIndex: 2,
  },
  {
    id: 4,
    question: "Hvaða gjaldeyri er notaður í Japan?",
    options: ["Dollari", "Evra", "Yen", "Pund"],
    correctIndex: 2,
  },
  {
    id: 5,
    question: "Hvað af eftirfarandi er stærsta dýrið?",
    options: ["Selur", "Ljón", "Úlfur", "Fíll"],
    correctIndex: 3,
  },
];
