"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "../_Components/Header";
import Footer from "../_Components/Footer";
import Image from "next/image";

interface ProductProps {
  id: number;
  name: string;
  description?: string;
  price: number;
  sale_price?: string;
  stock_quantity?: number;
  category: {
    id: number;
    name: string;
  };
  images?: string[];
  is_active?: boolean;
}

interface CartItem {
  id: number;
  product_id: number;
  quantity: number;
  product?: ProductProps;
}

export default function Store() {
  const [products, setProducts] = useState<ProductProps[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ProductProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<string>("name");
  const [cartItemCount, setCartItemCount] = useState(0);
  const [addingToCart, setAddingToCart] = useState<number | null>(null);
  const [showCartMessage, setShowCartMessage] = useState<{show: boolean, productName: string}>({show: false, productName: ""});
  
  const baseUrl = "http://127.0.0.1:8000/api";
  const baseImageUrl = "http://127.0.0.1:8000/storage/"; 

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${baseUrl}/products`);
      console.log("Full response:", response.data);
      
      let productsData;
      if (response.data.data && response.data.data.data && Array.isArray(response.data.data.data)) {
        productsData = response.data.data.data;
      } else if (response.data.data && Array.isArray(response.data.data)) {
        productsData = response.data.data;
      } else if (Array.isArray(response.data)) {
        productsData = response.data;
      } else if (response.data.items && Array.isArray(response.data.items)) {
        productsData = response.data.items;
      } else {
        throw new Error("Items data is not in expected format");
      }
      
      setProducts(productsData);
      setFilteredProducts(productsData);
    } catch (error) {
      console.error("Error fetching data:", error);
      if (axios.isAxiosError(error)) {
        setError(`Failed to fetch items: ${error.message}`);
      } else {
        setError("Failed to fetch items: Unknown error");
      }
    } finally {
      setLoading(false);
    }
  };

  // Fetch cart count
  const fetchCartCount = async () => {
    try {
       const response = await axios.get(`${baseUrl}/cart`);
    const cartItems: CartItem[] = response.data.data || response.data || [];
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    setCartItemCount(totalItems);
      
    } catch (error) {
      console.error("Error fetching cart count:", error);
      setCartItemCount(0);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCartCount();
  }, []);

  // Filter and sort products
  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(product => product.category.name === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort products
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "category":
          return a.category.name.localeCompare(b.category.name);
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  }, [products, selectedCategory, searchTerm, sortBy]);

  const getImageUrl = (imagePath: string) => {
    if (imagePath.startsWith('http')) {
      return imagePath;
    }
    return `${baseImageUrl}${imagePath}`;
  };

  const formatPrice = (price: number | string, salePrice?: string) => {
    const regularPrice = typeof price === 'string' ? parseFloat(price) : price;
    const sale = salePrice ? parseFloat(salePrice) : null;
    
    if (sale && sale < regularPrice) {
      return {
        current: sale,
        original: regularPrice,
        onSale: true
      };
    }
    
    return {
      current: regularPrice,
      original: null,
      onSale: false
    };
  };

  // Add to cart function with API integration
  const addToCart = async (product: ProductProps) => {
    try {
      setAddingToCart(product.id);
      
      // Call the backend API to add item to cart
      await axios.post(`${baseUrl}/cart/items`, {
        product_id: product.id,
        quantity: 1
      });

      // Update cart count
      await fetchCartCount();

      // Show success message
      setShowCartMessage({show: true, productName: product.name});
      setTimeout(() => {
        setShowCartMessage({show: false, productName: ""});
      }, 3000);

    } catch (error) {
      console.error("Error adding to cart:", error);
      // Show error message
      setShowCartMessage({show: true, productName: `Failed to add ${product.name} to cart`});
      setTimeout(() => {
        setShowCartMessage({show: false, productName: ""});
      }, 3000);
    } finally {
      setAddingToCart(null);
    }
  };

  // Get unique categories
  const categories = Array.from(new Set(products.map(product => product.category.name)));

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header cartItemCount={0} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-lg text-gray-600">Loading store...</div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header cartItemCount={0} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-lg text-red-600">Error: {error}</div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header cartItemCount={cartItemCount} />

      {/* Cart Success Message */}
      {showCartMessage.show && (
        <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg transition-all duration-300">
          <div className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-medium">
              {showCartMessage.productName.includes('Failed') 
                ? showCartMessage.productName 
                : `${showCartMessage.productName} added to cart!`
              }
            </span>
          </div>
        </div>
      )}

      <main className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              <span>/</span>
              <span className="text-gray-800">Store</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">All Products</h1>
            <p className="text-gray-600">Discover our complete collection of products</p>
          </div>
          
          {/* Filters and Search */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                  Search Products
                </label>
                <input
                  type="text"
                  id="search"
                  placeholder="Search by name or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 text-gray-600 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* Category Filter */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  id="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border text-gray-600 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Categories</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div>
                <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-2">
                  Sort By
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border text-gray-600 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="price-low">Price (Low to High)</option>
                  <option value="price-high">Price (High to Low)</option>
                  <option value="category">Category</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Info */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No products found matching your criteria</p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchTerm("");
                  setSortBy("name");
                }}
                className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((item) => {
                const priceInfo = formatPrice(item.price, item.sale_price);
                
                return (
                  <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                    {item.images && item.images.length > 0 && (
                      <div className="relative">
                        <img
                          src={getImageUrl(item.images[0])}
                          alt={item.name}
                          className="w-full h-48 object-cover"
                          onError={(e) => {
                            e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzZiNzI4MCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
                          }}
                        />
                        {priceInfo.onSale && (
                          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                            SALE
                          </div>
                        )}
                      </div>
                    )}
                    
                    <div className="p-4">
                      <div className="mb-2">
                        <span className="inline-block bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium">
                          {item.category.name}
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">{item.name}</h3>
                      
                      {item.description && (
                        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                          {item.description}
                        </p>
                      )}
                      
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          {priceInfo.onSale ? (
                            <>
                              <span className="text-lg font-bold text-green-600">
                                ${priceInfo.current}
                              </span>
                              <span className="text-sm text-gray-500 line-through">
                                ${priceInfo.original}
                              </span>
                            </>
                          ) : (
                            <span className="text-lg font-bold text-gray-800">
                              ${priceInfo.current}
                            </span>
                          )}
                        </div>
                        
                        <button 
                          onClick={() => addToCart(item)}
                          disabled={addingToCart === item.id}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition-colors duration-200 text-sm font-medium hover:shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {addingToCart === item.id ? 'Adding...' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}