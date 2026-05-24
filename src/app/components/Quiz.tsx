import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, X, Zap, Trophy, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const mockQuestions: Question[] = [
  {
    id: '1',
    question: 'What is the primary purpose of Retrieval-Augmented Generation (RAG)?',
    options: [
      'To fine-tune language models faster',
      'To enhance LLM responses with external knowledge',
      'To reduce model size',
      'To eliminate hallucinations completely',
    ],
    correctAnswer: 1,
    explanation: 'RAG combines retrieval systems with generation models to provide LLMs with relevant external information, improving accuracy and reducing hallucinations.',
  },
  {
    id: '2',
    question: 'Which of these is NOT a common attention mechanism in transformers?',
    options: [
      'Self-attention',
      'Multi-head attention',
      'Cross-attention',
      'Recursive attention',
    ],
    correctAnswer: 3,
    explanation: 'Transformers use self-attention, multi-head attention, and cross-attention. Recursive attention is not a standard transformer component.',
  },
  {
    id: '3',
    question: 'What does "temperature" control in LLM sampling?',
    options: [
      'Model training speed',
      'Token prediction randomness',
      'Context window size',
      'Memory usage',
    ],
    correctAnswer: 1,
    explanation: 'Temperature controls the randomness of predictions. Lower values make output more deterministic, while higher values increase creativity and randomness.',
  },
];

export function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const question = mockQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / mockQuestions.length) * 100;

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    setShowResult(true);
    if (selectedAnswer === question.correctAnswer) {
      setScore(score + 1);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  const handleNext = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsComplete(true);
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 }
      });
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setIsComplete(false);
  };

  if (isComplete) {
    const xpEarned = score * 50;
    const percentage = Math.round((score / mockQuestions.length) * 100);

    return (
      <div className="pt-20 md:pt-24 px-4 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-3">Quiz Complete!</h1>
          <p className="text-xl text-muted-foreground mb-8">
            You scored {score} out of {mockQuestions.length}
          </p>

          <div className="rounded-3xl bg-elevated border border-border-subtle p-8 mb-8">
            <div className="text-6xl font-bold mb-2">{percentage}%</div>
            <div className="text-muted-foreground mb-6">Accuracy</div>

            <div className="flex items-center justify-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-primary" />
              <span className="text-2xl font-bold text-primary">+{xpEarned} XP</span>
            </div>

            <div className="flex gap-3 mt-8">
              <motion.button
                onClick={handleRestart}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-4 rounded-2xl bg-primary text-white font-semibold"
              >
                Try Again
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-4 rounded-2xl bg-elevated border border-border-subtle font-semibold"
              >
                Back to Feed
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 md:pt-24 px-4 max-w-2xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">AI Knowledge Quiz</h1>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-elevated border border-border-subtle">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">{score * 50} XP</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-2">
          <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
            <span>Question {currentQuestion + 1} of {mockQuestions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-surface rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-primary to-secondary"
            />
          </div>
        </div>
      </motion.div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="mb-8"
        >
          <div className="rounded-3xl bg-elevated border border-border-subtle p-8 mb-6">
            <h2 className="text-xl font-semibold mb-8 leading-relaxed">
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correctAnswer;
                const showCorrect = showResult && isCorrect;
                const showIncorrect = showResult && isSelected && !isCorrect;

                return (
                  <motion.button
                    key={index}
                    onClick={() => handleSelect(index)}
                    disabled={showResult}
                    whileHover={!showResult ? { scale: 1.02 } : {}}
                    whileTap={!showResult ? { scale: 0.98 } : {}}
                    className={`w-full p-4 rounded-2xl text-left transition-all ${
                      showCorrect
                        ? 'bg-success/20 border-2 border-success text-success'
                        : showIncorrect
                        ? 'bg-danger/20 border-2 border-danger text-danger'
                        : isSelected
                        ? 'bg-primary/20 border-2 border-primary'
                        : 'bg-surface border-2 border-transparent hover:border-primary/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{option}</span>
                      {showCorrect && <Check className="w-5 h-5" />}
                      {showIncorrect && <X className="w-5 h-5" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="rounded-2xl bg-surface border border-border-subtle p-6 mb-6"
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    selectedAnswer === question.correctAnswer
                      ? 'bg-success/20 text-success'
                      : 'bg-danger/20 text-danger'
                  }`}>
                    {selectedAnswer === question.correctAnswer ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <X className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="font-semibold mb-2">
                      {selectedAnswer === question.correctAnswer ? 'Correct!' : 'Not quite'}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {question.explanation}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className="flex gap-3">
            {!showResult ? (
              <motion.button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-4 rounded-2xl bg-primary text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Submit Answer
              </motion.button>
            ) : (
              <motion.button
                onClick={handleNext}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-4 rounded-2xl bg-primary text-white font-semibold flex items-center justify-center gap-2"
              >
                {currentQuestion < mockQuestions.length - 1 ? 'Next Question' : 'See Results'}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
