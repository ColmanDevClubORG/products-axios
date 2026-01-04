import React, {useEffect, useState} from 'react';
import axios from 'axios';
import '../assets/css/common.css';
import '../assets/css/main.css';
import '../assets/css/product-page.css';
import Navbar from '../components/ui-elements/Navbar';
import Loading from '../components/ui-elements/Loading';
import { useParams } from 'react-router-dom';
import { Product } from '../types';


const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
     const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      console.log(response.data);
      setProduct(response.data);
      setLoading(false);
      }
      catch(error:any) {
        setError(error.message)
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);
  if (loading) {
    return <Loading />;
  }
  if (error || !product) {
    return (
      <div className='error-screen'>
        <p>Error: {error}</p>
      </div>
    );
  }
  return (
  <>
    <Navbar />
      <main className="main">
        <div className="container">
          <section className="product-page">
            <div className="product-page__grid">
              
              <div className="product-page__image-wrapper">
                <img
                  src={product.image}
                  alt={product.title}
                  className="product-page__image"
                />
              </div>

              
              <div className="product-page__info">
                <h1 className="product-page__title">{product.title}</h1>

                <p className="product-page__category">
                  Category: <span>{product.category}</span>
                </p>

                <div className="product-page__price-row">
                  <span className="product-page__price">${product.price}</span>
                  {product.rating && (
                    <span className="product-page__rating">
                      ⭐ {product.rating.rate} ({product.rating.count} reviews)
                    </span>
                  )}
                </div>

                <p className="product-page__description">
                  {product.description}
                </p>

                <div className="product-page__actions">
                  <button className="btn btn-primary">Add to Cart</button>
                  <button className="btn btn-secondary">Buy Now</button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default ProductPage;