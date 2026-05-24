import { BrowserRouter, Routes, Route } from 'react-router';
import { Navigation } from './components/Navigation';
import { HomeFeed } from './components/HomeFeed';
import { DailyChallenge } from './components/DailyChallenge';
import { Quiz } from './components/Quiz';
import { Profile } from './components/Profile';
import { Leaderboard } from './components/Leaderboard';
import { AILabs } from './components/AILabs';
import { Explore } from './components/Explore';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background gradient-mesh">
        <Navigation />
        <main className="pb-24 md:pb-8">
          <Routes>
            <Route path="/" element={<HomeFeed />} />
            <Route path="/challenge" element={<DailyChallenge />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/labs" element={<AILabs />} />
            <Route path="/explore" element={<Explore />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}