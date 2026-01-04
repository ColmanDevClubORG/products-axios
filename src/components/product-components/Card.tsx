import React from 'react';
import {Product} from '../../types';
import { Navigate, useNavigate } from 'react-router-dom';

const Card: React.FC<Product> = ({category,description,id,image,price,title,rating:{rate,count}}) => {
  const navigate = useNavigate();

  return (
    <div className='product scale-effect' onClick={() => navigate(`/products/${id}`)} key={id}>
      <div className='product-image'>
        <img src={image} alt={title} />
      </div>
      <div className='product-info'>
        <h2 className='product-title'>{title}</h2>
        <div className='product-brief'>
          <p><strong>Price: </strong>{price}</p>
          <p><strong>Rating: </strong>{rate}</p>
          <p><strong>Category: </strong>{category}</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
