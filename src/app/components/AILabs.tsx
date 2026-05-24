import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, Sparkles, BookmarkCheck, FileText, Lightbulb, Map, Bot } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const tools = [
  {
    id: 'summarize',
    name: 'Paper Summarizer',
    icon: FileText,
    description: 'Get AI-powered summaries of research papers',
    prompt: 'Summarize the key findings from the latest GPT-4 paper',
  },
  {
    id: 'explain',
    name: 'Concept Explainer',
    icon: Lightbulb,
    description: 'Break down complex AI concepts',
    prompt: 'Explain how attention mechanisms work in transformers',
  },
  {
    id: 'roadmap',
    name: 'Learning Roadmap',
    icon: Map,
    description: 'Generate personalized learning paths',
    prompt: 'Create a roadmap to become an AI engineer',
  },
];

const savedCards = [
  { id: '1', title: 'Chain-of-Thought Prompting', category: 'LLMs' },
  { id: '2', title: 'RAG Architecture Patterns', category: 'RAG' },
  { id: '3', title: 'Multi-Agent Systems', category: 'Agents' },
];

export function AILabs() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "👋 Welcome to AI Labs! I'm your personal AI assistant. I can help you summarize papers, explain concepts, generate learning roadmaps, and answer questions about your saved knowledge cards. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
    };

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: "I understand you're interested in learning more about that topic. Let me break it down for you:\n\n1. **Core Concept**: This is a fundamental building block in modern AI systems.\n\n2. **How it Works**: The mechanism operates by processing information through multiple layers of abstraction.\n\n3. **Real-World Applications**: You'll find this used in production systems at companies like OpenAI, Anthropic, and Google.\n\n4. **Next Steps**: I recommend checking out the related cards in your feed about this topic.\n\nWould you like me to generate a deeper dive or create a learning roadmap?",
    };

    setMessages([...messages, userMessage, assistantMessage]);
    setInput('');
  };

  const handleToolClick = (prompt: string) => {
    setInput(prompt);
  };

  return (
    <div className="pt-16 md:pt-24 h-screen flex flex-col md:flex-row">
      {/* Left Sidebar - Saved Knowledge */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="hidden md:block w-80 border-r border-border-subtle p-6 overflow-y-auto"
      >
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="font-semibold">AI Labs</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Your personal AI workspace for learning
          </p>
        </div>

        {/* Quick Tools */}
        <div className="mb-8">
          <h3 className="text-sm font-medium mb-3">Quick Tools</h3>
          <div className="space-y-2">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <motion.button
                  key={tool.id}
                  onClick={() => handleToolClick(tool.prompt)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full p-3 rounded-xl bg-elevated border border-border-subtle hover:border-primary/30 transition-all text-left"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium mb-1">{tool.name}</div>
                      <div className="text-xs text-muted-foreground">{tool.description}</div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Saved Cards */}
        <div>
          <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
            <BookmarkCheck className="w-4 h-4" />
            Saved Knowledge
          </h3>
          <div className="space-y-2">
            {savedCards.map((card) => (
              <div
                key={card.id}
                className="p-3 rounded-xl bg-surface border border-border-subtle hover:border-primary/30 transition-colors cursor-pointer"
              >
                <div className="text-sm font-medium mb-1">{card.title}</div>
                <div className="text-xs text-muted-foreground">{card.category}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right - Chat Interface */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 md:p-6 border-b border-border-subtle">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-semibold">AI Assistant</h2>
              <p className="text-sm text-muted-foreground">Always here to help</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-2xl ${
                  message.role === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-elevated border border-border-subtle'
                } rounded-2xl px-5 py-4`}
              >
                {message.role === 'assistant' && (
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-xs font-medium text-primary">AI Assistant</span>
                  </div>
                )}
                <div className="text-sm leading-relaxed whitespace-pre-line">
                  {message.content}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 md:p-6 border-t border-border-subtle">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask anything about AI..."
                className="flex-1 px-5 py-4 rounded-2xl bg-elevated border border-border-subtle focus:border-primary/50 focus:outline-none transition-colors"
              />
              <motion.button
                onClick={handleSend}
                disabled={!input.trim()}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary/20 transition-shadow flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Suggestions */}
            <div className="flex flex-wrap gap-2 mt-4">
              {['Explain RAG', 'Latest AI news', 'Quiz me'].map((suggestion) => (
                <motion.button
                  key={suggestion}
                  onClick={() => setInput(suggestion)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-xl bg-surface border border-border-subtle hover:border-primary/30 text-sm font-medium transition-colors"
                >
                  {suggestion}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
