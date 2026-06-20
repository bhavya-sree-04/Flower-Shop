import { useState } from 'react';
import { Star, ShoppingCart, Flower2 } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { FALLBACK_IMAGES, DEFAULT_FALLBACK } from '../data/products';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const { addToCart } = useCart();
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoading(false);
  };

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const imageSrc = imageError
    ? (FALLBACK_IMAGES[product.category] || DEFAULT_FALLBACK)
    : product.image;

  return (
    <div
      onClick={onClick}
      className="card cursor-pointer group"
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-100">
        {imageLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-50 to-lavender-50">
            <Flower2 className="w-12 h-12 text-primary-200 animate-pulse" />
          </div>
        )}
        <img
          src={imageSrc}
          alt={product.name}
          className={`w-full h-64 object-cover transition-all duration-500 group-hover:scale-110 ${
            imageLoading ? 'opacity-0' : 'opacity-100'
          }`}
          onError={handleImageError}
          onLoad={handleImageLoad}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <button
          onClick={handleAddToCart}
          className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-primary-500 hover:text-white"
        >
          <ShoppingCart className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <span className="text-primary-400 text-sm font-medium uppercase tracking-wide">
          {product.category}
        </span>
        <h3 className="font-serif text-lg font-semibold mt-1 mb-2 text-gray-800">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < Math.floor(product.rating)
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-gray-300'
              }`}
            />
          ))}
          <span className="text-sm text-gray-500 ml-1">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold text-primary-500">${product.price.toFixed(2)}</p>
          <button
            onClick={handleAddToCart}
            className="px-4 py-2 bg-primary-50 text-primary-600 rounded-full text-sm font-medium hover:bg-primary-100 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
