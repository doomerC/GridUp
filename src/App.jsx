import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useApp } from './store/AppContext';
import AppLayout from './components/AppLayout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Vlogs from './pages/Vlogs';
import Challenges from './pages/Challenges';
import ChallengeDetail from './pages/ChallengeDetail';
import Leaderboard from './pages/Leaderboard';
import Rewards from './pages/Rewards';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import PostPage from './pages/PostPage';
import Login from './pages/Login';

function Splash() {
  return (
    <div className="splash">
      <span className="splash-mark">⚡</span>
      <strong>GridUp</strong>
      <span>Loading your feed…</span>
    </div>
  );
}

function RequireAuth({ children }) {
  const { authed, authReady } = useApp();
  const location = useLocation();
  if (!authReady) return <Splash />;
  if (!authed) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return children;
}

function NotFound() {
  return (
    <div className="page">
      <div className="empty-state">
        <span className="empty-icon">🧭</span>
        <h3>Page not found</h3>
        <p>The link is broken or the page has moved. The feed is still there.</p>
        <a href="/" className="btn btn-primary">
          Back to home
        </a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        element={
          <RequireAuth>
            <AppLayout />
          </RequireAuth>
        }
      >
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/vlogs" element={<Vlogs />} />
        <Route path="/challenges" element={<Challenges />} />
        <Route path="/challenges/:id" element={<ChallengeDetail />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/u/:username" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/post/:postId" element={<PostPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
