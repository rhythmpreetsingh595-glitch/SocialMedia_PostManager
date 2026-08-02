import { createSelector } from '@reduxjs/toolkit'; // re-exports Reselect's createSelector
import { selectAllPosts } from './postsSlice';
import { selectActiveFilter, selectAllPlatforms } from '../platforms/platformsSlice';

/**
 * Experiment 2: memoized / derived-state selectors.
 *
 * createSelector(inputSelectors, resultFn) only re-runs resultFn when one of
 * the input selectors' return values actually changes (by reference).
 * If unrelated state changes (e.g. platformsSlice.status flips to 'loading'),
 * these selectors return the SAME cached array/object, so components using
 * them with useSelector do not re-render unnecessarily.
 */

// 1. Derived data: posts filtered by the currently active platform.
export const selectFilteredPosts = createSelector(
  [selectAllPosts, selectActiveFilter],
  (posts, activeFilter) => {
    if (activeFilter === 'all') return posts;
    return posts.filter((post) => post.platformId === activeFilter);
  }
);

// 2. Derived data: posts grouped by platform id -> { p1: [...], p2: [...] }
export const selectPostsGroupedByPlatform = createSelector(
  [selectAllPosts],
  (posts) => {
    return posts.reduce((groups, post) => {
      (groups[post.platformId] ??= []).push(post);
      return groups;
    }, {});
  }
);

// 3. Derived data: total reaction count across all posts (a single number).
export const selectTotalReactions = createSelector(
  [selectAllPosts],
  (posts) => posts.reduce((sum, post) => sum + post.reactions, 0)
);

// 4. Composed selector: platforms enriched with a live post count each.
//    Demonstrates chaining multiple memoized selectors together.
export const selectPlatformsWithPostCounts = createSelector(
  [selectAllPlatforms, selectPostsGroupedByPlatform],
  (platforms, grouped) =>
    platforms.map((platform) => ({
      ...platform,
      postCount: grouped[platform.id]?.length ?? 0,
    }))
);

// 5. Parametric memoized selector (per-post): a "selector factory".
//    Needed when a component needs a selector scoped to ONE item (e.g. a
//    single row in a list), so each row gets its own memoization cache
//    instead of sharing one and invalidating each other.
export const makeSelectPostReactions = () =>
  createSelector(
    [(state, postId) => state.posts.entities[postId]],
    (post) => post?.reactions ?? 0
  );
