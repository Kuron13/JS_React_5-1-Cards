import React from 'react';

export function CardContent({ title, text }) {
  
  return (
    <div className='card-content'>
      <h5 className='card-title'>{title}</h5>
      <div className='card-text'>{text}</div>
    </div>
  );

}
