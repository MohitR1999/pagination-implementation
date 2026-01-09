import { useEffect, useState } from "react";
import "./App.css";
import type { ProductResponse } from "../config/types/Product";
import { ProductCard } from "./components/ProductCard";

const PAGE_SIZE = 10;

export default function App() {
  const [data, setData] = useState<ProductResponse>();

  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products?limit=500"
        );
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);

  const handlePageChange = (index: number) => {
    setOffset(index);
  };

  const handleNext = () => {
    setOffset(prev => prev + 1);
  }

  const handlePrevious = () => {
    setOffset(prev => prev - 1);
  }

  const products = data?.products.length;
  const pages = Math.ceil((products ?? 0) / PAGE_SIZE);
  const start = offset * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  return (
    <div className="App">
      <h1>Pagination</h1>
      <div className="pagination-container">
        <button disabled={offset === 0} onClick={handlePrevious} className="pagination-button">{"<<"}</button>
        {[...Array(pages).keys()].map((n, i) => {
          return (
            <button
              key={n}
              className={offset === i ? 'pagination-button pagination-active-button' : 'pagination-button'}
              onClick={() => {
                handlePageChange(n);
              }}
            >
              {n}
            </button>
          );
        })}
        <button disabled={offset === pages - 1} onClick={handleNext} className="pagination-button">{">>"}</button>
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        {data &&
          data.products.slice(start, end).map((prod) => {
            return (
              <ProductCard
                image={prod.thumbnail}
                key={prod.id}
                title={prod.title}
              />
            );
          })}
      </div>
    </div>
  );
}
