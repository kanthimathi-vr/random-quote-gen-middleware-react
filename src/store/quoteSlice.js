// quoteSlice.js
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const fetchRandomQuote = createAsyncThunk(
  'quote/fetchRandomQuote',
  async (_, thunkAPI) => {
    try {
      const res = await fetch('https://dummyjson.com/quotes');
      if (!res.ok) {
        throw new Error('Failed to fetch quotes');
      }

      const data = await res.json();
      const quotes = data.quotes;

      if (!quotes || quotes.length === 0) {
        throw new Error('No quotes found');
      }

      const randomIndex = Math.floor(Math.random() * quotes.length);
      return quotes[randomIndex];
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  }
);

const quoteSlice = createSlice({
  name: 'quote',
  initialState: {
    quote: null,
    author: null,
    loading: false,
    error: null
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRandomQuote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRandomQuote.fulfilled, (state, action) => {
        state.loading = false;
        state.quote = action.payload.quote;
        state.author = action.payload.author;
      })
      .addCase(fetchRandomQuote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Unknown error';
      });
  }
});

export default quoteSlice.reducer;
