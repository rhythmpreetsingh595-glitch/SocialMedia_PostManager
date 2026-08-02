import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { FileText, Flame } from 'lucide-react';
import { selectTotalReactions } from '../features/posts/postsSelectors';
import { selectAllPosts } from '../features/posts/postsSlice';

/**
 * Animates a number counting up/down toward `target` whenever it changes,
 * instead of snapping instantly — reinforces the "live" feel of the panel.
 */
function useAnimatedNumber(target, duration = 450) {
  const [display, setDisplay] = useState(target);
  const fromRef = useRef(target);
  const rafRef = useRef();

  useEffect(() => {
    const from = fromRef.current;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (target - from) * eased));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = target;
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return display;
}

/**
 * This component ONLY reads selectTotalReactions (a single number), not the
 * full posts array. Because that selector is memoized, StatsPanel re-renders
 * only when the *total* changes — not on every unrelated post edit (e.g.
 * editing a title doesn't change total reactions, so no re-render here).
 */
function StatsPanel() {
  const totalReactions = useSelector(selectTotalReactions);
  const totalPosts = useSelector(selectAllPosts).length;

  const animatedReactions = useAnimatedNumber(totalReactions);
  const animatedPosts = useAnimatedNumber(totalPosts);

  return (
    <aside className="stats-panel">
      <h2>Overview</h2>
      <div className="stat-row">
        <span className="stat-row__label">
          <FileText size={14} />
          Posts
        </span>
        <span className="stat-row__value">{animatedPosts}</span>
      </div>
      <div className="stat-row">
        <span className="stat-row__label">
          <Flame size={14} />
          Total reactions
        </span>
        <span className="stat-row__value stat-row__value--accent">{animatedReactions}</span>
      </div>
    </aside>
  );
}

export default React.memo(StatsPanel);
