import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { request } from "graphql-request";

const Products = () => {
  const [products, setproducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { cocktails } = await request(
          "https://api-us-east-1.graphcms.com/v2/cl4ji8xe34tjp01yrexjifxnw/master",
          `
            {
              cocktails {
                id
                name
                slug
                info
                ingredients
                instructions
                image {
                  url
                }
                category
              }
            }
          `
        );
        setproducts(Array.isArray(cocktails) ? cocktails : []);
      } catch (error) {
        console.error("Error fetching cocktails:", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-5">
      <button
        onClick={() => navigate(-1)}
        className="mt-5 bg-sky-500 hover:bg-sky-600 text-white px-5 py-2 rounded-md"
      >
        Go Back
      </button>

      <div className="my-10 text-sky-500 text-3xl font-semibold">
        <h1>Cocktails</h1>
      </div>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
        {Array.isArray(products) && products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition"
          >
            <img
              src={product.image.url}
              alt={product.name}
              className="w-full h-64 object-cover rounded-md"
            />
            <div className="flex justify-between items-center mt-4">
              <div>
                <h2 className="text-xl font-semibold">{product.name}</h2>
                <span className="text-gray-600 text-sm">{product.info}</span>
              </div>
              <Link to={`/products/${product.slug}`}>
                <button className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-md">
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;