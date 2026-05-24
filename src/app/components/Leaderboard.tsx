import { motion } from 'motion/react';
import { Trophy, TrendingUp, TrendingDown, Minus, Crown, Medal, Award } from 'lucide-react';

interface User {
  rank: number;
  name: string;
  xp: number;
  streak: number;
  change: number;
  avatar: string;
}

const mockUsers: User[] = [
  { rank: 1, name: 'Sarah Chen', xp: 12847, streak: 45, change: 2, avatar: 'SC' },
  { rank: 2, name: 'Alex Rivera', xp: 11920, streak: 38, change: -1, avatar: 'AR' },
  { rank: 3, name: 'Jamie Kim', xp: 10553, streak: 42, change: 1, avatar: 'JK' },
  { rank: 4, name: 'Taylor Morgan', xp: 9876, streak: 31, change: 0, avatar: 'TM' },
  { rank: 5, name: 'Jordan Lee', xp: 9234, streak: 28, change: 3, avatar: 'JL' },
  { rank: 6, name: 'Casey Brown', xp: 8890, streak: 25, change: -2, avatar: 'CB' },
  { rank: 7, name: 'Morgan Davis', xp: 8456, streak: 22, change: 1, avatar: 'MD' },
  { rank: 8, name: 'Riley Park', xp: 7923, streak: 19, change: -1, avatar: 'RP' },
];

const currentUserRank = 47;

const getRankIcon = (rank: number) => {
  if (rank === 1) return Crown;
  if (rank === 2) return Medal;
  if (rank === 3) return Award;
  return null;
};

const getRankColor = (rank: number) => {
  if (rank === 1) return 'from-yellow-400 to-yellow-600';
  if (rank === 2) return 'from-gray-300 to-gray-500';
  if (rank === 3) return 'from-amber-600 to-amber-800';
  return 'from-primary to-secondary';
};

export function Leaderboard() {
  return (
    <div className="pt-20 md:pt-24 px-4 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 text-primary border border-primary/30 mb-4">
          <Trophy className="w-4 h-4" />
          <span className="text-sm font-medium">Weekly Rankings</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Leaderboard
        </h1>
        <p className="text-lg text-muted-foreground">
          Compete with top AI learners worldwide
        </p>
      </motion.div>

      {/* Your Rank Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="rounded-3xl bg-gradient-to-br from-primary/20 via-elevated to-secondary/20 border border-primary/30 p-6 mb-8"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary">
              <span className="text-xl font-bold text-white">YU</span>
            </div>
            <div>
              <div className="font-semibold mb-1">Your Rank</div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold">#{currentUserRank}</span>
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-success/20 text-success border border-success/30">
                  <TrendingUp className="w-3 h-3" />
                  <span className="text-xs font-medium">+3</span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground mb-1">This Week</div>
            <div className="text-2xl font-bold text-primary">1,247 XP</div>
          </div>
        </div>
      </motion.div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[mockUsers[1], mockUsers[0], mockUsers[2]].map((user, displayIndex) => {
          const actualRank = user.rank;
          const Icon = getRankIcon(actualRank);
          const height = actualRank === 1 ? 'h-32' : actualRank === 2 ? 'h-24' : 'h-20';
          const order = actualRank === 1 ? 'order-2' : actualRank === 2 ? 'order-1' : 'order-3';

          return (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + displayIndex * 0.1 }}
              className={`${order}`}
            >
              <div className="text-center mb-3">
                <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${getRankColor(actualRank)} flex items-center justify-center mb-2 ${
                  actualRank === 1 ? 'glow-primary w-20 h-20' : ''
                }`}>
                  {Icon ? (
                    <Icon className="w-8 h-8 text-white" />
                  ) : (
                    <span className="text-xl font-bold text-white">{user.avatar}</span>
                  )}
                </div>
                <div className="font-semibold mb-1">{user.name}</div>
                <div className="text-sm text-primary font-medium">{user.xp.toLocaleString()} XP</div>
              </div>
              <div className={`${height} rounded-t-2xl bg-gradient-to-br ${getRankColor(actualRank)} opacity-20`} />
            </motion.div>
          );
        })}
      </div>

      {/* Rankings List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-2xl bg-elevated border border-border-subtle overflow-hidden"
      >
        <div className="p-4 border-b border-border-subtle">
          <div className="grid grid-cols-12 gap-4 text-sm font-medium text-muted-foreground">
            <div className="col-span-1">Rank</div>
            <div className="col-span-5">User</div>
            <div className="col-span-3 text-right">XP</div>
            <div className="col-span-2 text-right">Streak</div>
            <div className="col-span-1 text-right">Trend</div>
          </div>
        </div>

        <div className="divide-y divide-border-subtle">
          {mockUsers.slice(3).map((user, index) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.05 }}
              className="p-4 hover:bg-surface/50 transition-colors"
            >
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-1">
                  <span className="text-lg font-bold">#{user.rank}</span>
                </div>

                <div className="col-span-5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                    <span className="text-sm font-bold text-white">{user.avatar}</span>
                  </div>
                  <span className="font-medium">{user.name}</span>
                </div>

                <div className="col-span-3 text-right">
                  <span className="font-semibold text-primary">{user.xp.toLocaleString()}</span>
                </div>

                <div className="col-span-2 text-right">
                  <div className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-surface">
                    <span className="text-sm font-medium">{user.streak}d</span>
                  </div>
                </div>

                <div className="col-span-1 text-right">
                  {user.change > 0 ? (
                    <div className="inline-flex items-center gap-1 text-success">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm font-medium">{user.change}</span>
                    </div>
                  ) : user.change < 0 ? (
                    <div className="inline-flex items-center gap-1 text-danger">
                      <TrendingDown className="w-4 h-4" />
                      <span className="text-sm font-medium">{Math.abs(user.change)}</span>
                    </div>
                  ) : (
                    <Minus className="w-4 h-4 text-muted-foreground ml-auto" />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Info */}
      <p className="text-center text-sm text-muted-foreground mt-6">
        Rankings update every Monday at 00:00 UTC
      </p>
    </div>
  );
}
