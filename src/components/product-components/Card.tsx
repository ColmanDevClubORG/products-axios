import React from 'react';
import { Product } from '../../types';

interface CardProps {
  product : Product;
}

const Card: React.FC<CardProps> = (cardProps) => {
  const {id,title,price,description,category,image,rating} = cardProps.product;
  return (
    <div className='product scale-effect'>
      <div className='product-image'>
        <img src={image} />
      </div>
      <div className='product-info'>
        <h2 className='product-title'>{title}</h2>
        <div className='product-brief'>
          <p><strong>Price: {price}</strong></p>
          <p><strong>Rating: {rating.rate} ({rating.count})</strong></p>
          <p><strong>Category: {category} </strong></p>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
