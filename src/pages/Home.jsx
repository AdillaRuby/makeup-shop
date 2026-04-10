// src/pages/Home.jsx
// Home page with product grid, search, brand filter, and Load More

import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Input from '../components/Input';
import Button from '../components/Button';
import Loader from '../components/Loader';
import { useFetch } from '../hooks/useFetch';

const Home = () => {
  const { data: products, loading, error } = useFetch();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [visibleCount, setVisibleCount] = useState(20);
  const [allBrands, setAllBrands] = useState([]);

  // Extract unique brands
  useEffect(() => {
    if (products.length > 0) {
      const brands = [...new Set(products.map(p => p.brand?.trim() || 'No Brand'))];
      setAllBrands(brands);
    }
  }, [products]);

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name?.toLowerCase().includes(searchTerm.toLowerCase());
    const productBrand = product.brand?.trim() || 'No Brand';
    const matchesBrand = !selectedBrand || productBrand === selectedBrand;
    return matchesSearch && matchesBrand;
  });

  const loadMore = () => {
    setVisibleCount(prev => prev + 20);
  };

  if (loading) {
    return (
      <div className="container">
        <h1>Makeup Products</h1>
        <div style={{display: 'flex', justifyContent: 'center', padding: '4rem'}}>
          <Loader />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <h1>Makeup Products</h1>
        <div style={{textAlign: 'center', color: 'red', padding: '2rem'}}>
          <p>Error: {error}</p>
          <Button onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Makeup Products</h1>
      
      {/* Controls */}
      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        flexWrap: 'wrap', 
        justifyContent: 'center', 
        marginBottom: '2rem',
        maxWidth: '600px',
        margin: '0 auto 2rem'
      }}>
        <Input
          placeholder="Search products by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="select"
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
        >
          <option value="">All Brands</option>
          {allBrands.map(brand => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <p style={{textAlign: 'center', fontSize: '1.2rem', color: 'var(--text)'}}>
          No products found matching your search.
        </p>
      ) : (
        <>
          <div className="product-grid">
            {filteredProducts.slice(0, visibleCount).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {visibleCount < filteredProducts.length && (
            <div style={{textAlign: 'center', marginTop: '2rem'}}>
              <Button onClick={loadMore}>
                Load More ({filteredProducts.length - visibleCount} remaining)
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;

