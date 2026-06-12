import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Categories = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const { data } = await axios.get("https://dummyjson.com/products/categories");
      setCategories(data);
    };
    getData();
  }, []);

  return (
    <div className="grid grid-cols-4 gap-4 p-8">
      {categories.map((cat, index) => (
        <Link
          key={index}
          to={`/category/${cat.slug}`}
          className="border rounded-xl p-4 text-center hover:bg-gray-100"
        >
          {cat.name}
        </Link>
      ))}
    </div>
  );
};

export default Categories;