import React from 'react';
import { Product } from '../../types';
import { Rating } from '../../types';

interface CardProps {
image:string;
title:string;
price:number;
rating:number;
category:string;  
}

const Card: React.FC<CardProps> = ({image, title, price, rating, category}) => {
  return (
    <div className='product scale-effect'>
      <div className='product-image'>
        <img src = {image} alt={title} />
      </div>
      <div className='product-info'>
        <h2 className='product-title'>{title}</h2>
        <div className='product-brief'>
          <p><strong>Price: </strong>{price}</p>
          <p><strong>Rating: </strong>{rating.rate} ({rating.count})</p>
          <p><strong>Category: </strong>{category}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
