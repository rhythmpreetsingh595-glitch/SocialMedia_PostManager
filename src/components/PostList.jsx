import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AlertTriangle, Inbox } from 'lucide-react';
import { fetchPosts, selectPostsStatus, selectPostsError } from '../features/posts/postsSlice';
import { selectFilteredPosts } from '../features/posts/postsSelectors';
import PostItem from './PostItem';

function SkeletonList() {
  return (
    <div>
      {[0, 1, 2].map((i) => (
        <div className="skeleton-card" key={i}>
          <div className="skeleton-line w-40" />
          <div className="skeleton-line w-90" />
          <div className="skeleton-line w-60" />
        </div>
      ))}
    </div>
  );
}

export default function PostList() {
  const dispatch = useDispatch();
  const status = useSelector(selectPostsStatus);
  const error = useSelector(selectPostsError);

  // Uses the memoized selector: only recomputes when posts or the active
  // filter change, not on every store update.
  const filteredPosts = useSelector(selectFilteredPosts);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchPosts());
  }, [status, dispatch]);

  if (status === 'loading') return <SkeletonList />;

  if (status === 'failed') {
    return (
      <div className="state-message state-message--error">
        <AlertTriangle size={22} />
        Error: {error}
      </div>
    );
  }

  if (filteredPosts.length === 0) {
    return (
      <div className="state-message">
        <Inbox size={22} />
        No posts for this platform yet.
      </div>
    );
  }

  return (
    <div className="post-list">
      {filteredPosts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
}
