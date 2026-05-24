import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bookmark, BookmarkCheck, ChevronRight, Flame, Sparkles, TrendingUp, Zap } from 'lucide-react';

interface Card {
  id: string;
  title: string;
  tldr: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  xp: number;
  readTime: string;
  trending: boolean;
  saved: boolean;
}

const mockCards: Card[] = [
  {
    id: '1',
    title: 'How GPT-4 Learns to Reason: Chain-of-Thought Prompting',
    tldr: 'Breaking down complex problems into steps dramatically improves LLM accuracy. Learn the technique behind o1 and o3 models.',
    category: 'LLMs',
    difficulty: 'Intermediate',
    xp: 150,
    readTime: '4 min',
    trending: true,
    saved: false,
  },
  {
    id: '2',
    title: 'RAG vs Fine-Tuning: When to Use Each Approach',
    tldr: 'Understanding the trade-offs between retrieval-augmented generation and model fine-tuning for production AI systems.',
    category: 'RAG',
    difficulty: 'Advanced',
    xp: 200,
    readTime: '6 min',
    trending: false,
    saved: false,
  },
  {
    id: '3',
    title: 'Multi-Agent Systems: Building Autonomous AI Teams',
    tldr: 'Create specialized AI agents that collaborate to solve complex tasks. Explore agent orchestration patterns and frameworks.',
    category: 'Agents',
    difficulty: 'Advanced',
    xp: 250,
    readTime: '8 min',
    trending: true,
    saved: false,
  },
  {
    id: '4',
    title: 'Vision Transformers Explained Simply',
    tldr: 'How attention mechanisms revolutionized computer vision. Learn the architecture behind CLIP, DALL-E, and modern vision models.',
    category: 'Vision',
    difficulty: 'Beginner',
    xp: 100,
    readTime: '5 min',
    trending: false,
    saved: false,
  },
];

const difficultyColors = {
  Beginner: 'bg-success/20 text-success border-success/30',
  Intermediate: 'bg-warning/20 text-warning border-warning/30',
  Advanced: 'bg-danger/20 text-danger border-danger/30',
};

export function HomeFeed() {
  const [cards, setCards] = useState(mockCards);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSave = (id: string) => {
    setCards(cards.map(card =>
      card.id === id ? { ...card, saved: !card.saved } : card
    ));
  };

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const currentCard = cards[currentIndex];

  return (
    <div className="pt-20 md:pt-24 px-4 max-w-2xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-3">
          <Flame className="w-5 h-5 text-primary" />
          <span className="text-sm font-medium text-muted-foreground">
            3 day streak • Keep it going!
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          Your AI Feed
        </h1>
        <p className="text-muted-foreground">
          Personalized knowledge cards curated for you
        </p>
      </motion.div>

      {/* Feed Counter */}
      <div className="flex items-center justify-center gap-2 mb-6">
        {cards.map((_, index) => (
          <div
            key={index}
            className={`h-1 rounded-full transition-all ${
              index === currentIndex
                ? 'w-8 bg-primary'
                : index < currentIndex
                ? 'w-1 bg-primary/40'
                : 'w-1 bg-elevated'
            }`}
          />
        ))}
      </div>

      {/* Card Stack */}
      <div className="relative h-[600px] mb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCard.id}
            initial={{ opacity: 0, scale: 0.95, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.95, rotateY: 10 }}
            transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
            className="absolute inset-0"
          >
            <div className="relative h-full rounded-3xl bg-elevated border border-border-subtle overflow-hidden group hover:border-primary/30 transition-all">
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Content */}
              <div className="relative h-full p-8 flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                      {currentCard.category}
                    </span>
                    {currentCard.trending && (
                      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-secondary/20 text-secondary border border-secondary/30">
                        <TrendingUp className="w-3 h-3" />
                        <span className="text-xs font-medium">Trending</span>
                      </div>
                    )}
                  </div>
                  <motion.button
                    onClick={() => handleSave(currentCard.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 rounded-xl hover:bg-surface transition-colors"
                  >
                    {currentCard.saved ? (
                      <BookmarkCheck className="w-5 h-5 text-primary fill-primary" />
                    ) : (
                      <Bookmark className="w-5 h-5 text-muted-foreground" />
                    )}
                  </motion.button>
                </div>

                {/* Title */}
                <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
                  {currentCard.title}
                </h2>

                {/* AI Insight Badge */}
                <div className="flex items-start gap-3 mb-6 p-4 rounded-2xl bg-surface/50 border border-border-subtle">
                  <Sparkles className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-xs font-medium text-primary mb-1">AI TL;DR</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {currentCard.tldr}
                    </p>
                  </div>
                </div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Stats */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border-subtle">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Zap className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Reward</div>
                      <div className="text-sm font-bold text-primary">+{currentCard.xp} XP</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${difficultyColors[currentCard.difficulty]}`}>
                      {currentCard.difficulty}
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground ml-auto">
                    {currentCard.readTime} read
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg hover:shadow-primary/20 transition-shadow flex items-center justify-center gap-2"
                  >
                    Start Learning
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <motion.button
          onClick={handleNext}
          disabled={currentIndex >= cards.length - 1}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 rounded-2xl bg-surface border border-border-subtle text-foreground font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:border-primary/30 transition-colors"
        >
          Next Card
        </motion.button>
      </div>

      {/* Progress Text */}
      <div className="text-center mt-6 text-sm text-muted-foreground">
        {currentIndex + 1} of {cards.length} cards today
      </div>
    </div>
  );
}
