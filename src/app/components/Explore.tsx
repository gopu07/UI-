import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, TrendingUp, Sparkles, Zap, BookmarkCheck } from 'lucide-react';

const topics = [
  { id: 'llms', name: 'LLMs', count: 247, color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  { id: 'agents', name: 'Agents', count: 189, color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
  { id: 'rag', name: 'RAG', count: 156, color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  { id: 'vision', name: 'Vision', count: 134, color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
  { id: 'mlops', name: 'MLOps', count: 98, color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  { id: 'diffusion', name: 'Diffusion', count: 87, color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  { id: 'robotics', name: 'Robotics', count: 76, color: 'bg-red-500/20 text-red-400 border-red-500/30' },
  { id: 'opensource', name: 'Open Source', count: 203, color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
];

const trendingTopics = [
  { tag: 'GPT-4 Architecture', count: '1.2k' },
  { tag: 'Claude 4 Features', count: '890' },
  { tag: 'Agent Frameworks', count: '756' },
  { tag: 'Vector Databases', count: '634' },
  { tag: 'LoRA Fine-tuning', count: '512' },
];

const cards = [
  {
    id: '1',
    title: 'Understanding Mixture of Experts in LLMs',
    description: 'Deep dive into how MoE models like Mixtral achieve efficiency through sparse activation patterns.',
    category: 'LLMs',
    difficulty: 'Advanced',
    xp: 200,
    trending: true,
  },
  {
    id: '2',
    title: 'Building Production RAG Systems',
    description: 'Best practices for deploying retrieval-augmented generation in real-world applications.',
    category: 'RAG',
    difficulty: 'Intermediate',
    xp: 150,
    trending: false,
  },
  {
    id: '3',
    title: 'Vision Transformers from Scratch',
    description: 'Learn the architecture powering modern computer vision models like CLIP and DINOv2.',
    category: 'Vision',
    difficulty: 'Advanced',
    xp: 250,
    trending: true,
  },
  {
    id: '4',
    title: 'Autonomous AI Agent Design Patterns',
    description: 'Explore ReACT, Plan-and-Execute, and other paradigms for building intelligent agents.',
    category: 'Agents',
    difficulty: 'Intermediate',
    xp: 175,
    trending: true,
  },
];

const difficultyColors = {
  Beginner: 'bg-success/20 text-success border-success/30',
  Intermediate: 'bg-warning/20 text-warning border-warning/30',
  Advanced: 'bg-danger/20 text-danger border-danger/30',
};

export function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  return (
    <div className="pt-20 md:pt-24 px-4 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Explore AI
        </h1>
        <p className="text-lg text-muted-foreground">
          Discover new topics and expand your knowledge
        </p>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search AI topics, papers, concepts..."
            className="w-full pl-14 pr-6 py-5 rounded-2xl bg-elevated border border-border-subtle focus:border-primary/50 focus:outline-none transition-colors text-lg"
          />
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-12"
      >
        <h2 className="text-xl font-bold mb-4">Topics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {topics.map((topic, index) => (
            <motion.button
              key={topic.id}
              onClick={() => setSelectedTopic(selectedTopic === topic.id ? null : topic.id)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`p-4 rounded-2xl border transition-all ${
                selectedTopic === topic.id
                  ? topic.color
                  : 'bg-elevated border-border-subtle hover:border-primary/30'
              }`}
            >
              <div className={`text-lg font-bold mb-1 ${
                selectedTopic === topic.id ? '' : 'text-foreground'
              }`}>
                {topic.name}
              </div>
              <div className={`text-sm ${
                selectedTopic === topic.id ? 'opacity-80' : 'text-muted-foreground'
              }`}>
                {topic.count} cards
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Trending */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-12"
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-bold">Trending Now</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {trendingTopics.map((topic) => (
            <motion.button
              key={topic.tag}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-xl bg-elevated border border-border-subtle hover:border-primary/30 transition-colors flex items-center gap-2"
            >
              <span className="font-medium">{topic.tag}</span>
              <span className="text-sm text-muted-foreground">·</span>
              <span className="text-sm text-muted-foreground">{topic.count}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Cards Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="text-xl font-bold mb-4">Recommended for You</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl bg-elevated border border-border-subtle hover:border-primary/30 transition-all overflow-hidden group cursor-pointer"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                      {card.category}
                    </span>
                    {card.trending && (
                      <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-secondary/20 text-secondary border border-secondary/30">
                        <TrendingUp className="w-3 h-3" />
                        <span className="text-xs font-medium">Hot</span>
                      </div>
                    )}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 rounded-xl hover:bg-surface transition-colors"
                  >
                    <BookmarkCheck className="w-5 h-5 text-muted-foreground" />
                  </motion.button>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {card.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border-subtle">
                  <div className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                    difficultyColors[card.difficulty as keyof typeof difficultyColors]
                  }`}>
                    {card.difficulty}
                  </div>
                  <div className="flex items-center gap-1.5 text-primary">
                    <Zap className="w-4 h-4" />
                    <span className="text-sm font-medium">+{card.xp} XP</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Personalization Prompt */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="mt-12 rounded-2xl bg-gradient-to-br from-primary/20 via-elevated to-secondary/20 border border-primary/30 p-8 text-center"
      >
        <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2">Want More Personalized Content?</h3>
        <p className="text-muted-foreground mb-6">
          Complete quizzes and read more cards to help us understand your interests better
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 rounded-2xl bg-primary text-white font-semibold"
        >
          Take Preferences Quiz
        </motion.button>
      </motion.div>
    </div>
  );
}
