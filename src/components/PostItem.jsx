import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Trash2, ThumbsUp } from 'lucide-react';
import { reactionAdded, postDeleted } from '../features/posts/postsSlice';
import { selectPlatformById } from '../features/platforms/platformsSlice';
import PlatformBadge from './PlatformBadge';
import { getPlatformMeta } from '../utils/platformMeta';

/**
 * React.memo prevents this row from re-rendering when a SIBLING post
 * changes (e.g. someone else's reaction count going up), because its own
 * props (`post`) stay referentially unchanged in that case — this is the
 * "minimize unnecessary re-renders" objective of Experiment 2.
 */
function PostItem({ post }) {
  const dispatch = useDispatch();
  const platform = useSelector((state) => selectPlatformById(state, post.platformId));
  const [isBumping, setIsBumping] = useState(false);
  const [floaters, setFloaters] = useState([]);

  // useMemo: avoid recomputing a derived display string on every render
  // unless the inputs it depends on actually change.
  const summary = useMemo(
    () => (post.body.length > 80 ? `${post.body.slice(0, 80)}…` : post.body),
    [post.body]
  );

  const meta = getPlatformMeta(platform?.name);
  const accentColor = meta.color.startsWith('#') ? meta.color : '#dd2a7b';

  // Subtle 3D tilt that follows the cursor, reset on mouse leave.
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform =
      `perspective(700px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateY(-2px)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  const handleReact = () => {
    dispatch(reactionAdded({ postId: post.id }));
    setIsBumping(true);
    setTimeout(() => setIsBumping(false), 320);
    const id = Date.now();
    setFloaters((f) => [...f, id]);
    setTimeout(() => setFloaters((f) => f.filter((x) => x !== id)), 600);
  };

  return (
    <article
      className="post-card"
      style={{ '--card-accent': accentColor }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <header>
        <h3>{post.title}</h3>
        <PlatformBadge name={platform?.name} size="sm" />
      </header>
      <p>{summary}</p>
      <footer>
        <button
          className={`reaction-btn${isBumping ? ' is-bumping' : ''}`}
          onClick={handleReact}
        >
          <ThumbsUp size={13} />
          {post.reactions}
          {floaters.map((id) => (
            <span className="reaction-float" key={id}>+1</span>
          ))}
        </button>
        <button className="delete-btn" onClick={() => dispatch(postDeleted(post.id))}>
          <Trash2 size={13} />
          Delete
        </button>
      </footer>
    </article>
  );
}

export default React.memo(PostItem);
