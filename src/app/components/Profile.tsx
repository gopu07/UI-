import { motion } from 'motion/react';
import { AreaChart, Area, BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { Trophy, Zap, Flame, Target, BookmarkCheck, Award } from 'lucide-react';

const xpData = [
  { id: 'xp-mon', day: 'Mon', xp: 420 },
  { id: 'xp-tue', day: 'Tue', xp: 680 },
  { id: 'xp-wed', day: 'Wed', xp: 520 },
  { id: 'xp-thu', day: 'Thu', xp: 890 },
  { id: 'xp-fri', day: 'Fri', xp: 750 },
  { id: 'xp-sat', day: 'Sat', xp: 1247 },
  { id: 'xp-sun', day: 'Sun', xp: 0 },
];

const topicsData = [
  { id: 'topic-llms', topic: 'LLMs', score: 92 },
  { id: 'topic-agents', topic: 'Agents', score: 85 },
  { id: 'topic-rag', topic: 'RAG', score: 78 },
  { id: 'topic-vision', topic: 'Vision', score: 71 },
  { id: 'topic-mlops', topic: 'MLOps', score: 65 },
];

const achievements = [
  { id: '1', name: 'First Steps', description: 'Complete your first card', unlocked: true },
  { id: '2', name: 'Week Warrior', description: '7 day streak', unlocked: true },
  { id: '3', name: 'Knowledge Seeker', description: 'Read 50 cards', unlocked: true },
  { id: '4', name: 'Quiz Master', description: 'Score 100% on a quiz', unlocked: false },
  { id: '5', name: 'AI Expert', description: 'Reach level 10', unlocked: false },
  { id: '6', name: 'Streak Legend', description: '30 day streak', unlocked: false },
];

const heatmapData = Array.from({ length: 20 }, (_, weekIndex) =>
  Array.from({ length: 7 }, (_, dayIndex) => {
    const intensity = Math.random();
    return intensity > 0.7 ? 3 : intensity > 0.4 ? 2 : intensity > 0.2 ? 1 : 0;
  })
);

export function Profile() {
  const level = 8;
  const currentXP = 1247;
  const nextLevelXP = 2000;
  const levelProgress = (currentXP / nextLevelXP) * 100;

  return (
    <div className="pt-20 md:pt-24 px-4 max-w-6xl mx-auto pb-12">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-primary">
              <span className="text-2xl font-bold text-white">L{level}</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold mb-1">Your Profile</h1>
              <p className="text-muted-foreground">AI Learning Journey</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-2xl font-bold">{currentXP.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total XP</div>
            </div>
          </div>
        </div>

        {/* Level Progress */}
        <div className="rounded-2xl bg-elevated border border-border-subtle p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold">Level {level}</span>
            <span className="text-sm text-muted-foreground">
              {currentXP} / {nextLevelXP} XP
            </span>
          </div>
          <div className="h-3 bg-surface rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${levelProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            />
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            {nextLevelXP - currentXP} XP until level {level + 1}
          </p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Flame, label: 'Day Streak', value: '7', color: 'text-primary' },
          { icon: Target, label: 'Cards Read', value: '142', color: 'text-secondary' },
          { icon: Trophy, label: 'Rank', value: '#47', color: 'text-warning' },
          { icon: BookmarkCheck, label: 'Saved', value: '23', color: 'text-success' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-2xl bg-elevated border border-border-subtle p-6 hover:border-primary/30 transition-colors"
          >
            <stat.icon className={`w-8 h-8 ${stat.color} mb-3`} />
            <div className="text-2xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* XP Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl bg-elevated border border-border-subtle p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold">Weekly XP</h3>
            <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-primary/20 text-primary border border-primary/30">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">4,507 XP</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={xpData}>
              <defs>
                <linearGradient id="xpGradientProfile" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="day"
                stroke="rgba(229, 231, 235, 0.3)"
                style={{ fontSize: '12px' }}
                tickLine={false}
              />
              <YAxis
                stroke="rgba(229, 231, 235, 0.3)"
                style={{ fontSize: '12px' }}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="xp"
                stroke="#8B5CF6"
                strokeWidth={2}
                fill="url(#xpGradientProfile)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Topics Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl bg-elevated border border-border-subtle p-6"
        >
          <h3 className="font-semibold mb-6">Topic Mastery</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={topicsData} layout="vertical">
              <XAxis
                type="number"
                stroke="rgba(229, 231, 235, 0.3)"
                style={{ fontSize: '12px' }}
                tickLine={false}
              />
              <YAxis
                type="category"
                dataKey="topic"
                stroke="rgba(229, 231, 235, 0.3)"
                style={{ fontSize: '12px' }}
                width={60}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '12px',
                }}
              />
              <Bar dataKey="score" fill="#06B6D4" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Learning Heatmap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-2xl bg-elevated border border-border-subtle p-6 mb-8"
      >
        <h3 className="font-semibold mb-6">Learning Activity</h3>
        <div className="overflow-x-auto">
          <div className="inline-flex gap-1">
            {heatmapData.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {week.map((intensity, dayIndex) => (
                  <div
                    key={`${weekIndex}-${dayIndex}`}
                    className={`w-3 h-3 rounded-sm ${
                      intensity === 0
                        ? 'bg-surface'
                        : intensity === 1
                        ? 'bg-primary/30'
                        : intensity === 2
                        ? 'bg-primary/60'
                        : 'bg-primary'
                    }`}
                    title={`Day ${weekIndex * 7 + dayIndex + 1}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
          <span>Less</span>
          <div className="flex gap-1">
            <div key="heat-0" className="w-3 h-3 rounded-sm bg-surface" />
            <div key="heat-1" className="w-3 h-3 rounded-sm bg-primary/30" />
            <div key="heat-2" className="w-3 h-3 rounded-sm bg-primary/60" />
            <div key="heat-3" className="w-3 h-3 rounded-sm bg-primary" />
          </div>
          <span>More</span>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-2xl bg-elevated border border-border-subtle p-6"
      >
        <h3 className="font-semibold mb-6">Achievements</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`rounded-2xl p-4 border transition-all ${
                achievement.unlocked
                  ? 'bg-primary/10 border-primary/30'
                  : 'bg-surface border-border-subtle opacity-50'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl mb-3 flex items-center justify-center ${
                achievement.unlocked
                  ? 'bg-primary/20 text-primary'
                  : 'bg-surface text-muted-foreground'
              }`}>
                <Award className="w-6 h-6" />
              </div>
              <div className="font-semibold mb-1 text-sm">{achievement.name}</div>
              <div className="text-xs text-muted-foreground">{achievement.description}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
