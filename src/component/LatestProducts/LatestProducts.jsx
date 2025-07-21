import React, { useEffect, useState } from "react";
const LatestProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/latestProducts.json") // Place this file in `public/`
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <section className="bg-gray-900 rounded-2xl shadow-2xl p-6 md:p-10 text-white mx-4 md:mx-10 my-10">
      <h2 className="text-4xl font-extrabold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        Discover Latest Products
      </h2>
      <p className="text-lg text-center text-gray-300 mb-12 max-w-2xl mx-auto">
        Explore groundbreaking tools and innovations launched by our vibrant
        community. Find your next favorite app!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-gray-800 rounded-xl p-6 shadow-lg text-center hover:scale-105 transition duration-300"
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-24 h-24 rounded-full mx-auto border-2 border-purple-500 object-cover"
            />
            <h3 className="text-xl font-bold mt-4">{product.name}</h3>
            <p className="text-gray-400 my-3 text-sm">{product.description}</p>
            <button className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-700 rounded-full font-semibold hover:opacity-90">
              Upvote {product.upvotes}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestProducts;
