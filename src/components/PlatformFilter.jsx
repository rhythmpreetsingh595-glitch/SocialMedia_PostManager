import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPlatforms, platformFilterChanged } from '../features/platforms/platformsSlice';
import { selectActiveFilter } from '../features/platforms/platformsSlice';
import { selectPlatformsWithPostCounts } from '../features/posts/postsSelectors';
import { selectAllPosts } from '../features/posts/postsSlice';
import { getPlatformMeta } from '../utils/platformMeta';

export default function PlatformFilter() {
  const dispatch = useDispatch();
  const activeFilter = useSelector(selectActiveFilter);
  // Derived data: platforms + how many posts each has (memoized selector).
  const platforms = useSelector(selectPlatformsWithPostCounts);
  const totalPosts = useSelector(selectAllPosts).length;

  useEffect(() => {
    dispatch(fetchPlatforms());
  }, [dispatch]);

  return (
    <div className="filter-bar">
      <span className="filter-bar__label">Filter by platform</span>
      <div className="filter-pills" role="group" aria-label="Filter posts by platform">
        <button
          type="button"
          className={`filter-pill${activeFilter === 'all' ? ' is-active' : ''}`}
          onClick={() => dispatch(platformFilterChanged('all'))}
        >
          <span className="filter-pill__dot" style={{ background: '#8b93a7' }} />
          All
          <span className="filter-pill__count">{totalPosts}</span>
        </button>
        {platforms.map((p) => {
          const meta = getPlatformMeta(p.name);
          const solidColor = meta.color.startsWith('#') ? meta.color : '#dd2a7b';
          return (
            <button
              type="button"
              key={p.id}
              className={`filter-pill${activeFilter === p.id ? ' is-active' : ''}`}
              onClick={() => dispatch(platformFilterChanged(p.id))}
            >
              <span
                className="filter-pill__dot"
                style={{ background: meta.bg.startsWith('#') ? meta.bg : solidColor }}
              />
              {p.name}
              <span className="filter-pill__count">{p.postCount}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
