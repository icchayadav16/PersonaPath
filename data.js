// personapath/data.js

// ✅ MBTI Type Details for all 16 types
export const TYPE_DETAILS = {
  "ISTJ": {
    title: "The Inspector",
    description: "Responsible, serious, and detail-oriented. ISTJs value tradition and loyalty, excelling in organization and planning."
  },
  "ISFJ": {
    title: "The Nurturer",
    description: "Warm, caring, and dependable. ISFJs enjoy helping others and are dedicated to their responsibilities."
  },
  "INFJ": {
    title: "The Advocate",
    description: "Idealistic, insightful, and deeply principled. INFJs seek purpose and want to make a positive impact in the world."
  },
  "INTJ": {
    title: "The Mastermind",
    description: "Strategic, independent, and visionary. INTJs are driven to turn ideas into reality and value efficiency."
  },
  "ISTP": {
    title: "The Craftsman",
    description: "Practical, observant, and adventurous. ISTPs enjoy hands-on problem-solving and thrive in flexible environments."
  },
  "ISFP": {
    title: "The Artist",
    description: "Gentle, sensitive, and creative. ISFPs value personal freedom and express themselves through art and action."
  },
  "INFP": {
    title: "The Mediator",
    description: "Idealistic, empathetic, and open-minded. INFPs care deeply about authenticity and personal values."
  },
  "INTP": {
    title: "The Thinker",
    description: "Curious, analytical, and inventive. INTPs enjoy exploring concepts and solving theoretical problems."
  },
  "ESTP": {
    title: "The Dynamo",
    description: "Energetic, bold, and action-oriented. ESTPs are natural risk-takers who thrive in dynamic environments."
  },
  "ESFP": {
    title: "The Performer",
    description: "Spontaneous, lively, and fun-loving. ESFPs enjoy entertaining others and living in the present moment."
  },
  "ENFP": {
    title: "The Champion",
    description: "Enthusiastic, imaginative, and warm. ENFPs thrive on new experiences and forming deep connections."
  },
  "ENTP": {
    title: "The Visionary",
    description: "Inventive, quick-witted, and enthusiastic. ENTPs love brainstorming and challenging conventional ideas."
  },
  "ESTJ": {
    title: "The Supervisor",
    description: "Organized, assertive, and dependable. ESTJs value rules, order, and leadership in group settings."
  },
  "ESFJ": {
    title: "The Provider",
    description: "Caring, outgoing, and social. ESFJs enjoy helping others and thrive in harmonious environments."
  },
  "ENFJ": {
    title: "The Protagonist",
    description: "Charismatic, inspiring, and empathetic. ENFJs are natural leaders who prioritize relationships and harmony."
  },
  "ENTJ": {
    title: "The Commander",
    description: "Confident, decisive, and strategic. ENTJs are natural leaders who excel at organizing people and systems."
  }
};

// ✅ MBTI Questions
export const QUESTIONS = [
  // Extraversion (E) vs Introversion (I)
  { text: "You feel energized when you are around groups of people.", type: "EI", reverse: false },
  { text: "You prefer quiet time alone to recharge your energy.", type: "EI", reverse: true },
  { text: "You are talkative and enjoy starting conversations.", type: "EI", reverse: false },
  { text: "You prefer listening over speaking in group discussions.", type: "EI", reverse: true },
  { text: "You feel comfortable meeting new people and making friends easily.", type: "EI", reverse: false },
  { text: "You often need time alone after social events to recover energy.", type: "EI", reverse: true },
  { text: "You are more productive when working in groups than when working alone.", type: "EI", reverse: false },
  { text: "You find long periods of socializing draining, even if you enjoyed them.", type: "EI", reverse: true },

  // Sensing (S) vs Intuition (N)
  { text: "You focus on facts and details more than ideas and concepts.", type: "SN", reverse: false },
  { text: "You often think about possibilities beyond the present reality.", type: "SN", reverse: true },
  { text: "You prefer step-by-step instructions over exploring different approaches.", type: "SN", reverse: false },
  { text: "You enjoy brainstorming new and abstract ideas.", type: "SN", reverse: true },
  { text: "You are practical and grounded in real-world applications.", type: "SN", reverse: false },
  { text: "You rely more on gut feelings than on past experiences.", type: "SN", reverse: true },
  { text: "You enjoy learning from real examples more than from theories.", type: "SN", reverse: false },
  { text: "You naturally look for hidden meanings and patterns in events.", type: "SN", reverse: true },

  // Thinking (T) vs Feeling (F)
  { text: "You make decisions based on logic rather than personal concerns.", type: "TF", reverse: false },
  { text: "You prioritize empathy and compassion when making decisions.", type: "TF", reverse: true },
  { text: "You value fairness and truth over maintaining harmony.", type: "TF", reverse: false },
  { text: "You avoid hurting people’s feelings, even if it means compromising the truth.", type: "TF", reverse: true },
  { text: "You are more convinced by logical reasoning than emotional appeals.", type: "TF", reverse: false },
  { text: "You often find yourself considering how choices will affect others emotionally.", type: "TF", reverse: true },
  { text: "You are direct and objective when resolving conflicts.", type: "TF", reverse: false },
  { text: "You are warm and supportive, often putting others’ needs first.", type: "TF", reverse: true },

  // Judging (J) vs Perceiving (P)
  { text: "You prefer planning ahead rather than being spontaneous.", type: "JP", reverse: false },
  { text: "You enjoy flexibility and keeping your options open.", type: "JP", reverse: true },
  { text: "You feel comfortable when everything is organized and structured.", type: "JP", reverse: false },
  { text: "You dislike strict schedules and prefer going with the flow.", type: "JP", reverse: true },
  { text: "You like to finish tasks well before the deadline.", type: "JP", reverse: false },
  { text: "You often leave projects unfinished until the last minute.", type: "JP", reverse: true },
  { text: "You are disciplined and stick closely to your plans.", type: "JP", reverse: false },
  { text: "You adapt quickly to unexpected changes in plans.", type: "JP", reverse: true }
];
