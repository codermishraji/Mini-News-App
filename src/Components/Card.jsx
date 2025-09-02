import React from 'react';

const Card = ({ data }) => {
  return (
    <div className="card-container">
      {data?.map((item, index) => (
        <div className="card" key={index}>
          <img src={item.urlToImage} alt={item.title} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <a href={item.url} target="_blank" rel="noreferrer">Read more</a>
        </div>
      ))}
    </div>
  );
};

export default Card;
