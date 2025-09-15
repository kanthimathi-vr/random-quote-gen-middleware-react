import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchRandomQuote } from '../store/quoteSlice';

function QuoteBox() {
  const dispatch = useDispatch();
  const { quote, author, loading, error } = useSelector(state => state.quote);

  useEffect(() => {
    // fetch a quote on component mount
    dispatch(fetchRandomQuote());
  }, [dispatch]);

  const handleNewQuote = () => {
    dispatch(fetchRandomQuote());
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow-md text-center">
      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      {!loading && !error && quote && (
        <>
          <p className="text-xl italic mb-4">"{quote}"</p>
          <p className="text-right font-semibold">- {author}</p>
        </>
      )}
      <button
        onClick={handleNewQuote}
        className="mt-6 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
      >
        New Quote
      </button>
    </div>
  );
}

export default QuoteBox;
