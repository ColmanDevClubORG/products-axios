import React from "react";
import { Product } from "../../types";

interface CardProps {
  Product: Product;
}

const Card: React.FC<CardProps> = ({ Product }: CardProps) => {
  return (
    <div className="product scale-effect">
      <div className="product-image">
        <img src={Product.image} />
      </div>
      <div className="product-info">
        <h2 className="product-title">{Product.title}</h2>
        <div className="product-brief">
          <p>
            <strong>Price:{Product.price} </strong>
          </p>
          <p>
            <strong>Rating:{Product.rating.rate} </strong>
          </p>
          <p>
            <strong>Category:{Product.category} </strong>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card;
