import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Products = ({ cart, setCart }) => {
  const [allData, setAllData] = useState([]);
  const [data, setData] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [inStockOnly, setInStockOnly] = useState(false);

  useEffect(() => {
    const getData = async () => {
      const { data } = await axios.get("https://dummyjson.com/products?limit=100");
      setAllData(data.products);
      setData(data.products);
    };
    getData();
  }, []);

  useEffect(() => {
    let filtered = allData;

    filtered = filtered.filter(
      (el) => el.price >= minPrice && el.price <= maxPrice
    );

    if (inStockOnly) {
      filtered = filtered.filter(
        (el) => el.availabilityStatus === "In Stock"
      );
    }

    setData(filtered);
  }, [minPrice, maxPrice, inStockOnly, allData]);

  return (
    <div className="flex flex-col gap-6 py-8 px-12">
      {/* Filtres */}
      <div className="flex items-center gap-8 flex-wrap">
        <div className="flex items-center gap-2">
          <label className="font-semibold text-sm">Min Price:</label>
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            className="border border-gray-200 rounded px-2 py-1 w-24 outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <label className="font-semibold text-sm">Max Price:</label>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="border border-gray-200 rounded px-2 py-1 w-24 outline-none"
          />
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="inStock"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
          />
          <label htmlFor="inStock" className="font-semibold text-sm cursor-pointer">
            In Stock only
          </label>
        </div>
      </div>

      {/* Résultats */}
      {data.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {data.map((el, index) => (
            <Link
              to={`/product/${el.id}`}
              className="flex flex-col gap-3 border border-gray-200 rounded-xl p-3 shadow hover:-translate-y-1 transition-all ease-linear duration-300"
              key={index}
            >
              <img src={el.thumbnail} alt={el.title} className="w-2/3 mx-auto" />
              <h1 className="text-xl font-semibold italic">{el.title}</h1>
              <div className="flex items-center justify-between">
                <span className="text-orange-600 font-semibold">${el.price}</span>
                <span className="text-sm text-gray-500">{el.availabilityStatus}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;