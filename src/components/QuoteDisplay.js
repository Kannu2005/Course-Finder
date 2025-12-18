import React, { useState, useEffect } from 'react';
import './QuoteDisplay.css';

const QuoteDisplay = () => {
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuote();
  }, []);

  const fetchQuote = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://api.quotable.io/random');
      const data = await response.json();
      setQuote(data.content);
      setAuthor(data.author);
    } catch (error) {
      setQuote('Keep learning and growing!');
      setAuthor('Course Finder');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="quote-display">
      {loading ? (
        <p className="quote-text">Loading inspiration...</p>
      ) : (
        <>
          <p className="quote-text">"{quote}"</p>
          <p className="quote-author">— {author}</p>
        </>
      )}
    </div>
  );
};

export default QuoteDisplay;
