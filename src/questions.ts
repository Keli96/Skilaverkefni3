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
    question: "Hvaða tungumál er React skrifað í?",
    options: ["Python", "Java", "JavaScript", "C#"],
    correctIndex: 2,
  },
  {
    id: 5,
    question: "Hvaða dýr er kallað konungur dýranna?",
    options: ["Tígrisdýr", "Ljón", "Úlfur", "Fíll"],
    correctIndex: 1,
  },
];
