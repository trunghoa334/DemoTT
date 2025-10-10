import { useEffect, useState } from "react";
import { getProducts } from "../api";
import ProductItem from "./ProductItem";
import SearchBar from "./SearchBar";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getProducts().then((res) => setProducts(res.data));
  }, []);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 10 }}>
      <SearchBar value={search} onChange={setSearch} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 20 }}>
        {filtered.map((p) => (
          <ProductItem key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
