import Footer from "../components/Footer/Footer";
import { useEffect, useRef, useState, useContext } from "react";
import ProductCard from "../components/ProductCard/ProductCard";
import Header from "../components/Header/Header";
import { AuthContext } from "../context/AuthContext";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const PRODUCTS_PER_LOAD = 8; // First 2 rows
  const LOAD_MORE = 4; // One row at a time

  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_LOAD);

  const loadMoreRef = useRef(null);

  const { user } = useContext(AuthContext);
  useEffect(() => {
    fetch("http://127.0.0.1:8000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredProducts = products.filter((product) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText) ||
      (product.description &&
        product.description.toLowerCase().includes(searchText));

    const matchesCategory =
      category === "All" ||
      product.category.toLowerCase() === category.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  const [recentProducts, setRecentProducts] = useState([]);
  useEffect(() => {
  if (!user) {
    setRecentProducts([]);
    return;
  }

  const recent =
    JSON.parse(sessionStorage.getItem("recentlyViewed")) || [];

  setRecentProducts(recent);
}, [user]);
  useEffect(() => {
    setVisibleCount(PRODUCTS_PER_LOAD);
  }, [search, category]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];

        if (
          target.isIntersecting &&
          visibleCount < filteredProducts.length
        ) {
          setVisibleCount((prev) =>
            Math.min(prev + LOAD_MORE, filteredProducts.length)
          );
        }
      },
      {
        threshold: 1.0,
      }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => {
      if (loadMoreRef.current) {
        observer.unobserve(loadMoreRef.current);
      }
    };
  }, [visibleCount, filteredProducts.length]);

  return (
    <>
      <Header />

      <div className="home">
        <input
          className="search-box"
          type="text"
          placeholder="Search products, category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="category-buttons">
          <button onClick={() => setCategory("All")}>
            All
          </button>

          <button onClick={() => setCategory("Laptop")}>
            Laptop
          </button>

          <button onClick={() => setCategory("Smartphone")}>
            Smartphone
          </button>

          <button onClick={() => setCategory("Audio")}>
            Audio
          </button>
        </div>

        <div className="products-grid">
          {filteredProducts
            .slice(0, visibleCount)
            .map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
        </div>

        {/* Invisible trigger for loading more */}
        {visibleCount < filteredProducts.length && (
          <div
            ref={loadMoreRef}
            style={{
              height: "20px",
              margin: "20px 0",
            }}
          />
        )}
      </div>
{user && recentProducts.length > 0 &&  (
  <div className="recent-section">

    <h2>Recently Viewed</h2>

    <div className="products-grid">
      {recentProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>

  </div>
)}
      <Footer />
    </>
  );
}