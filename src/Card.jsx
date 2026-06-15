import React from 'react';
import Images from './Images';

function Card(props) {
  return (
    <div className="card">
        <Images imgsrc={props.imgsrc} />
      <div className="card-info">
        <span>{props.title}</span>
        <h3>{props.sname}</h3>
        <a href={props.link} target="_blank" rel="noreferrer">
          <button>Watch Now</button>
        </a>
      </div>
    </div>
  );
}

export default Card;