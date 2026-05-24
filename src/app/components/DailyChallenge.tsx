import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Flame, Target, Zap, Trophy, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Mission {
  id: string;
  title: string;
  description: string;
  xp: number;
  completed: boolean;
  icon: typeof Target;
}

const mockMissions: Mission[] = [
  {
    id: '1',
    title: 'Read 3 AI Cards',
    description: 'Complete your daily reading goal',
    xp: 100,
    completed: true,
    icon: Target,
  },
  {
    id: '2',
    title: 'Complete a Quiz',
    description: 'Test your knowledge on any topic',
    xp: 150,
    completed: false,
    icon: Zap,
  },
  {
    id: '3',
    title: 'Explore New Topics',
    description: 'Discover 2 new AI domains',
    xp: 75,
    completed: false,
    icon: Trophy,
  },
];

export function DailyChallenge() {
  const [missions, setMissions] = useState(mockMissions);
  const currentStreak = 7;
  const totalXP = missions.reduce((sum, m) => sum + (m.completed ? m.xp : 0), 0);
  const maxXP = missions.reduce((sum, m) => sum + m.xp, 0);
  const progress = (totalXP / maxXP) * 100;

  const handleComplete = (id: string) => {
    const mission = missions.find(m => m.id === id);
    if (mission && !mission.completed) {
      setMissions(missions.map(m =>
        m.id === id ? { ...m, completed: true } : m
      ));

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  return (
    <div className="pt-20 md:pt-24 px-4 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary border border-primary/30 mb-4">
          <Calendar className="w-4 h-4" />
          <span className="text-sm font-medium">Saturday, May 23</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Daily Challenge
        </h1>
        <p className="text-lg text-muted-foreground">
          Complete missions to earn XP and maintain your streak
        </p>
      </motion.div>

      {/* Streak Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-8 rounded-3xl bg-gradient-to-br from-primary/20 via-elevated to-secondary/20 border border-primary/30 p-8 overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center glow-primary">
              <Flame className="w-8 h-8 text-primary" />
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">{currentStreak} Days</div>
              <div className="text-sm text-muted-foreground">Current Streak</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary mb-1">+{totalXP} XP</div>
            <div className="text-sm text-muted-foreground">Earned Today</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Daily Progress</span>
            <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <div className="h-3 bg-surface/50 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            />
          </div>
        </div>
      </motion.div>

      {/* Missions */}
      <div className="space-y-4 mb-12">
        <h2 className="text-xl font-bold mb-4">Today's Missions</h2>
        {missions.map((mission, index) => {
          const Icon = mission.icon;
          return (
            <motion.div
              key={mission.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className={`rounded-2xl bg-elevated border transition-all ${
                mission.completed
                  ? 'border-success/30 bg-success/5'
                  : 'border-border-subtle hover:border-primary/30'
              }`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      mission.completed
                        ? 'bg-success/20 text-success'
                        : 'bg-surface text-muted-foreground'
                    }`}>
                      {mission.completed ? (
                        <Check className="w-6 h-6" />
                      ) : (
                        <Icon className="w-6 h-6" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold mb-1 ${
                        mission.completed ? 'line-through text-muted-foreground' : ''
                      }`}>
                        {mission.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {mission.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-primary">+{mission.xp} XP</span>
                      </div>
                    </div>
                  </div>
                  {!mission.completed && (
                    <motion.button
                      onClick={() => handleComplete(mission.id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-2 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors"
                    >
                      Start
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Weekly Calendar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-2xl bg-elevated border border-border-subtle p-6"
      >
        <h3 className="font-semibold mb-4">This Week</h3>
        <div className="grid grid-cols-7 gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
            const isCompleted = index < 6;
            const isToday = index === 5;
            return (
              <div key={day} className="text-center">
                <div className="text-xs text-muted-foreground mb-2">{day}</div>
                <div
                  className={`w-full aspect-square rounded-xl flex items-center justify-center text-sm font-medium ${
                    isCompleted
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'bg-surface text-muted-foreground'
                  } ${isToday ? 'ring-2 ring-primary ring-offset-2 ring-offset-elevated' : ''}`}
                >
                  {isCompleted ? <Check className="w-5 h-5" /> : index + 17}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
