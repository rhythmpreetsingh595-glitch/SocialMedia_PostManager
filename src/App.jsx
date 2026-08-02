import React from 'react';
import { Radio } from 'lucide-react';
import PostForm from './components/PostForm';
import PlatformFilter from './components/PlatformFilter';
import PostList from './components/PostList';
import StatsPanel from './components/StatsPanel';
import LogoCube from './components/LogoCube';
import './index.css';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__title">
          <LogoCube />
          <div>
            <h1>Posts &amp; Platforms</h1>
            <p>A live view of what's going out across your connected platforms.</p>
          </div>
        </div>
        <span className="live-pill">
          <span className="live-dot" />
          <Radio size={13} />
          LIVE
        </span>
      </header>
      <div className="layout">
        <div className="main-column">
          <PlatformFilter />
          <PostList />
        </div>
        <div className="side-column">
          <StatsPanel />
          <PostForm />
        </div>
      </div>
    </div>
  );
}
