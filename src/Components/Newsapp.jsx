import React, { useEffect, useState } from 'react';
import Card from './Card';
import Loader from './Loader';
import "../index.css";

const Newsapp = () => {
  const [search, setSearch] = useState("india");
  const [newsData, setNewsData] = useState([]); // null → []
  const [loading, setLoading] = useState(true);

  const API_KEY = "384b341c7bb348fd8ca4f1778da41bf9";

  const getData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`
      );
      const jsonData = await response.json();
      console.log(jsonData.articles);
      setNewsData(jsonData.articles || []); // safe fallback
    } catch (error) {
      console.error("Error fetching news:", error);
      setNewsData([]); // fail hone par bhi empty array
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleInput = (e) => {
    setSearch(e.target.value);
  };

  const userInput = (event) => {
    setSearch(event.target.value);
    getData();
  };

  return (
    <div>
      <nav>
        <div>
          <h1>Trendy News</h1>
        </div>
        <ul>
          <a>All News Trending</a>
        </ul>
        <div className="searchBar">
          <input
            type="text"
            placeholder="Search News"
            value={search}
            onChange={handleInput}
          />
          <button onClick={() => getData()}>Search</button>
        </div>
      </nav>

      <div>
        <p className="head">Stay Updated with TrendyNews</p>
      </div>

      <div className="categoryBtn">
        <button onClick={userInput} value="sports">Sports</button>
        <button onClick={userInput} value="politics">Politics</button>
        <button onClick={userInput} value="entertainment">Entertainment</button>
        <button onClick={userInput} value="health">Health</button>
        <button onClick={userInput} value="fitness">Fitness</button>
      </div>

      <div>
        {loading ? <Loader /> : (
          newsData.length > 0 ? (
            <Card data={newsData} />
          ) : (
            <p>No news found</p>
          )
        )}
      </div>
    </div>
  );
};

export default Newsapp;
