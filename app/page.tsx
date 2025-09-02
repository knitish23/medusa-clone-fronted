"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import Footer from "./_Components/Footer";
import Header from "./_Components/Header";
import Link from "next/link";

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

export default function Home() {
  const [products, setProducts] = useState<ProductProps[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const url = "http://127.0.0.1:8000/api/products";
  const baseImageUrl = "http://127.0.0.1:8000/storage/"; 

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(url);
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
    fetchData();
  }, []);

  const getImageUrl = (imagePath: string) => {
    if (imagePath.startsWith('http')) {
      return imagePath; // Already a full URL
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

  // Group products by category
  const groupProductsByCategory = (products: ProductProps[]) => {
    const grouped = products.reduce((acc, product) => {
      const categoryName = product.category.name;
      if (!acc[categoryName]) {
        acc[categoryName] = [];
      }
      acc[categoryName].push(product);
      return acc;
    }, {} as Record<string, ProductProps[]>);
    
    return grouped;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header cartItemCount={0} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-lg text-gray-600">Loading items...</div>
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

  if (!Array.isArray(products)) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header cartItemCount={0} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-lg text-red-600">Error: Items data is not in the correct format</div>
        </div>
        <Footer />
      </div>
    );
  }

  const groupedProducts = groupProductsByCategory(products);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header cartItemCount={0} />

      <main className="flex-1 py-8">
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Latest Drops</h1>
            <span className="text-blue-600 hover:text-blue-800 cursor-pointer font-medium">
              <Link href="/store" className=" hover:text-blue-800">View all</Link></span>
              
          </div>
        
          {products.length === 0 ? (
            <p className="text-center text-gray-600 text-lg">No items found</p>
          ) : (
            <div className="space-y-12">
              {Object.entries(groupedProducts).map(([categoryName, categoryProducts]) => (
                <div key={categoryName}>
                  {/* Category Title */}
                  <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-600">
                    {categoryName}
                  </h2>
                  
                  {/* Products Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {categoryProducts.map((item) => {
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
                                  // Fallback for broken images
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
                          
                          <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.name}</h3>
                            
                            {item.description && (
                              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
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
                              
                              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 text-sm font-medium">
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}