export interface PostData {
  id: number;
  caption: string;
  timestamp: string;
  author: string;
}

const STARTERS = [
  "Just thinking about",
  "Honestly,",
  "Can't believe",
  "Finally finished",
  "Spending the day",
  "Ki obosta?", 
  "Nothing beats",
  "So excited for",
  "Sometimes you just have to",
  "Feeling grateful for"
];

const MIDDLES = [
  "this amazing weather.",
  "some fresh coffee ☕.",
  "the weekend vibes.",
  "my new project.",
  "a long walk in the park.",
  "eating some biryani today!",
  "chilling with friends.",
  "listening to old songs.",
  "learning something new.",
  "taking a break from everything."
];

const ENDINGS = [
  "Life is good.",
  "What do you think?",
  "Anyone else feel this way?",
  "Simply the best.",
  "Need this right now.",
  "Valo theko sobai.", 
  "Let's gooo!",
  "Peace out ✌️",
  "Just wow.",
  "#blessed #life"
];

const NAMES = ["Alex", "Jordan", "Sam", "Taylor", "Rahim", "Priya", "Morgan", "Casey", "Samin", "Riley"];

const random = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

export const generatePosts = (count: number): PostData[] => {
  return Array.from({ length: count }, (_, i) => {
    // Generate a 3-6 line caption
    const lineCount = Math.floor(Math.random() * 4) + 3; 
    let captionLines = [];
    
    for(let j=0; j<lineCount; j++) {
      captionLines.push(`${random(STARTERS)} ${random(MIDDLES)} ${random(ENDINGS)}`);
    }

    return {
      id: i + 1,
      caption: captionLines.join('\n'),
      timestamp: `${Math.floor(Math.random() * 12) + 1}h ago`,
      author: random(NAMES)
    };
  });
};