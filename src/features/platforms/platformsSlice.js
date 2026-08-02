import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit';
import { fetchPlatformsFromServer } from '../../api/mockApi';

const platformsAdapter = createEntityAdapter();

const initialState = platformsAdapter.getInitialState({
  status: 'idle',
  error: null,
  activeFilter: 'all', // which platform is currently selected in the UI ('all' or a platform id)
});

export const fetchPlatforms = createAsyncThunk('platforms/fetchPlatforms', async () => {
  return await fetchPlatformsFromServer();
});

const platformsSlice = createSlice({
  name: 'platforms',
  initialState,
  reducers: {
    platformFilterChanged(state, action) {
      state.activeFilter = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchPlatforms.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPlatforms.fulfilled, (state, action) => {
        state.status = 'succeeded';
        platformsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchPlatforms.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { platformFilterChanged } = platformsSlice.actions;
export default platformsSlice.reducer;

export const {
  selectAll: selectAllPlatforms,
  selectById: selectPlatformById,
} = platformsAdapter.getSelectors((state) => state.platforms);

export const selectPlatformsStatus = (state) => state.platforms.status;
export const selectActiveFilter = (state) => state.platforms.activeFilter;
