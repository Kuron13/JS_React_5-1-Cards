import React from 'react';

export function Card({ img = null, children }) {
  
  return (
    <div className='card'>
      {img !== null && (<img className="card-img" src={img} alt='Картинка'/>)}
      <div className='card-body'>
        {children}
        <a href='#' className='btn card-btn'>Куда-то</a>
      </div>
    </div>
  );

}