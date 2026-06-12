import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const CategoryProducts = () => {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const { data } = await axios.get(`https://dummyjson.com/products/category/${slug}`);
      setProducts(data.products);
    };
    getData();
  }, [slug]);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6 capitalize">{slug}</h1>
      <div className="grid grid-cols-4 gap-4">
        {products.map((el, index) => (
          <Link
            key={index}
            to={`/product/${el.id}`}
            className="flex flex-col gap-3"
          >
            <img src={el.thumbnail} alt={el.title} />
            <h2>{el.title}</h2>
            <span>{el.price}$</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryProducts;