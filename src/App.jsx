import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
  const isAuth = localStorage.getItem('user');
  return isAuth ? children : <Navigate to="/" />;
};

import './index.css';

// Layouts
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';

// Core Screens
import WelcomeOnboardingVocalNoir from './screens/WelcomeOnboardingVocalNoir';
import LogInVocalNoir from './screens/LogInVocalNoir';
import SignUpVocalNoir from './screens/SignUpVocalNoir';
import HomeDiscoverFeedVocalNoir from './screens/HomeDiscoverFeedVocalNoir';
import PlaylistDetailViewLateNightVibes from './screens/PlaylistDetailViewLateNightVibes';
import LikedSongsVocalNoir from './screens/LikedSongsVocalNoir';
import UserProfileAlexRivera from './screens/UserProfileAlexRivera';
import SettingsVocalNoir from './screens/SettingsVocalNoir';
import QueueUpNext from './screens/QueueUpNext';

// Newly Added Screens
import FriendActivityVocalNoir from './screens/FriendActivityVocalNoir';
import SearchResultsVocalNoir from './screens/SearchResultsVocalNoir';
import EqualizerAudioVocalNoir from './screens/EqualizerAudioVocalNoir';
import UpgradetoPremiumVocalNoir from './screens/UpgradetoPremiumVocalNoir';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<WelcomeOnboardingVocalNoir />} />
          <Route path="/login" element={<LogInVocalNoir />} />
          <Route path="/signup" element={<SignUpVocalNoir />} />
        </Route>

        {/* Main Routes */}
        <Route element={<PrivateRoute><MainLayout /></PrivateRoute>}>
          <Route path="/home" element={<HomeDiscoverFeedVocalNoir />} />
          <Route path="/playlist/:id" element={<PlaylistDetailViewLateNightVibes />} />
          <Route path="/liked-songs" element={<LikedSongsVocalNoir />} />
          <Route path="/profile" element={<UserProfileAlexRivera />} />
          <Route path="/settings" element={<SettingsVocalNoir />} />
          <Route path="/queue" element={<QueueUpNext />} />
          
          {/* New Routes */}
          <Route path="/search" element={<SearchResultsVocalNoir />} />
          <Route path="/friends" element={<FriendActivityVocalNoir />} />
          <Route path="/equalizer" element={<EqualizerAudioVocalNoir />} />
          <Route path="/upgrade" element={<UpgradetoPremiumVocalNoir />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
