// Simulates a real backend with network latency so we can exercise
// Redux Toolkit's async thunk lifecycle (pending / fulfilled / rejected).

const MOCK_POSTS = [
  { id: '1', title: 'Getting started with Redux Toolkit', body: 'RTK removes most Redux boilerplate.', platformId: 'p1', reactions: 4 },
  { id: '2', title: 'Why normalize your store', body: 'Normalized state avoids duplication and deep nesting.', platformId: 'p2', reactions: 2 },
  { id: '3', title: 'Selectors and memoization', body: 'createSelector caches derived data between renders.', platformId: 'p1', reactions: 7 },
];

const MOCK_PLATFORMS = [
  { id: 'p1', name: 'Twitter/X' },
  { id: 'p2', name: 'LinkedIn' },
  { id: 'p3', name: 'Instagram' },
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchPostsFromServer() {
  await delay(600);
  return MOCK_POSTS;
}

export async function fetchPlatformsFromServer() {
  await delay(400);
  return MOCK_PLATFORMS;
}

export async function createPostOnServer(newPost) {
  await delay(500);
  return { ...newPost, id: Date.now().toString(), reactions: 0 };
}
