/**
 * Offline demo responses. No backend, no API key, no external AI.
 * Each reply is an array of lines; the chat shows them one line at a time.
 * Edit these rules to change what the demo bot says.
 */
const RULES = [
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening'],
    reply: [
      'Hello! 😊',
      'Welcome to the demo assistant.',
      'You can ask about pricing, features, support, or opening hours.',
    ],
  },
  {
    keywords: ['price', 'pricing', 'cost', 'plan', 'plans', 'subscription'],
    reply: [
      'We offer three demo plans.',
      'Starter: free for individuals.',
      'Pro: $19 per month for growing teams.',
      'Business: custom pricing with priority support.',
    ],
  },
  {
    keywords: ['feature', 'features', 'capabilities', 'what can you do', 'do you do'],
    reply: [
      'Here is what this demo shows:',
      'Smooth chat bubbles and a typing indicator.',
      'One-line-at-a-time answers with a typing effect.',
      'Automatic scrolling to the newest message.',
    ],
  },
  {
    keywords: ['support', 'help', 'issue', 'problem', 'bug', 'contact'],
    reply: [
      'I am sorry you are facing an issue.',
      'For this demo, you can email support@example.com.',
      'Try describing the problem in one short sentence.',
    ],
  },
  {
    keywords: ['hours', 'open', 'opening', 'timings', 'when are you'],
    reply: [
      'Our demo team is available Monday to Friday.',
      'Hours: 9:00 AM to 6:00 PM, local time.',
    ],
  },
  {
    keywords: ['thank', 'thanks', 'thx'],
    reply: ["You're welcome! 🙏", 'Happy to help. Is there anything else?'],
  },
  {
    keywords: ['bye', 'goodbye', 'see you'],
    reply: ['Goodbye! Have a wonderful day. 👋', 'Tap the chat icon anytime to talk again.'],
  },
  {
    keywords: ['who are you', 'your name', 'what are you', 'bot'],
    reply: [
      'I am a demo chatbot built with React and Vite.',
      'I use simple keyword matching, so no API key is needed.',
    ],
  },
]

const FALLBACK_REPLIES = [
  [
    'That is an interesting question!',
    'This is a demo bot, so my answers are limited.',
    'Try asking about pricing, features, support, or hours.',
  ],
  [
    'I am not sure about that one yet.',
    'Try asking about pricing or features.',
  ],
  [
    'Thanks for your message!',
    'Could you tell me a little more about what you need?',
  ],
]

const RULE_PATTERNS = RULES.map((rule) => ({
  pattern: new RegExp(`\\b(${rule.keywords.join('|')})\\b`, 'i'),
  reply: rule.reply,
}))

/**
 * Returns the demo reply (an array of lines) for a user message.
 */
export function getDemoReply(message) {
  const text = message.trim()

  for (const rule of RULE_PATTERNS) {
    if (rule.pattern.test(text)) {
      return rule.reply
    }
  }

  const index = Math.floor(Math.random() * FALLBACK_REPLIES.length)
  return FALLBACK_REPLIES[index]
}
