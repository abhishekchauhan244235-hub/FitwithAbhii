import { useEffect, useState } from "react";
import { ArrowRight, BadgePercent, Dumbbell, Search, ShieldCheck, Truck } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

const categories = [
  ["ALL", "All products"],
  ["CREATINE", "Creatine"],
  ["WHEY_PROTEIN", "Whey protein"],
  ["PLANT_PROTEIN", "Plant protein"],
  ["PRE_WORKOUT", "Pre-workout"],
  ["ACCESSORIES", "Gear"],
];

function ShopPage() {
  const [searchParams] = useSearchParams();
  const { addItem, itemCount } = useCart();
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("ALL");
  const [sort, setSort] = useState("top_rated");
  const [search, setSearch] = useState("");
  const [onSale, setOnSale] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [retryKey, setRetryKey] = useState(0);
  const hasActiveFilters = category !== "ALL" || onSale || Boolean(search.trim());

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    if (categories.some(([value]) => value === categoryParam)) setCategory(categoryParam);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const timer = window.setTimeout(() => {
      api.get("/v1/shop/products", {
        params: {
          ...(category !== "ALL" ? { category } : {}),
          ...(search.trim() ? { search: search.trim() } : {}),
          ...(onSale ? { onSale: "true" } : {}),
          sort,
        },
      }).then(({ data }) => {
        if (active) {
          setProducts(data.products || []);
          setError("");
        }
      }).catch((requestError) => {
        if (active) setError(requestError.message);
      }).finally(() => {
        if (active) setLoading(false);
      });
    }, search ? 220 : 0);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [category, onSale, search, sort, retryKey]);

  const addProduct = async (product, variant) => {
    try {
      await addItem(product._id, variant._id);
      setNotice(`${product.name} added to your bag.`);
      window.setTimeout(() => setNotice(""), 2600);
      return true;
    } catch (requestError) {
      setNotice(requestError.message);
      window.setTimeout(() => setNotice(""), 3600);
      return false;
    }
  };

  return (
    <main className="storefront">
      <div className="store-ticker"><span>⚡</span> Use code <strong>ABHI20</strong> for 20% off orders ₹1,500+ <i /> Free delivery on orders ₹2,500+</div>
      <section className="Abhi-Shop">
        <div className="Abhi-Shop-copy">
          <span className="eyebrow"><Dumbbell size={15} /> TRAIN WITH INTENT</span>
          <h1>Better training<br /><span>starts here.</span></h1>
          <p>Science-backed essentials. Straightforward ingredients. Made for the work you put in.</p>
          <a className="hero-shop-cta" href="#catalog">Shop the collection <ArrowRight size={17} /></a>
        </div>
        <div className="hero-product-stamp"><span>FWA</span><strong>BUILT<br />FOR YOUR<br />NEXT REP.</strong><small>FIT WITH ABHI · PERFORMANCE SERIES</small></div>
        <div className="shop-hero-orb" />
      </section>

      <section className="store-perks" aria-label="Store benefits">
        <div><Truck size={20} /><span><strong>Fast, free delivery</strong><small>Free shipping over ₹2,500</small></span></div>
        <div><ShieldCheck size={20} /><span><strong>Quality you can trust</strong><small>Carefully selected essentials</small></span></div>
        <div><BadgePercent size={20} /><span><strong>Member-only savings</strong><small>20% off with ABHI20 on ₹1,500+</small></span></div>
      </section>

      <section id="catalog" className="catalog-section">
        <div className="catalog-heading">
          <div><span className="eyebrow">THE PERFORMANCE SHOP</span><h2>Find your next essential.</h2><p>Purposeful products for the days you show up.</p></div>
          <Link to="/cart" className="catalog-cart-link">Your bag <span>{itemCount}</span></Link>
        </div>
        <div className="catalog-toolbar">
          <div className="category-tabs" role="tablist" aria-label="Shop categories">
            {categories.map(([value, label]) => (
              <button type="button" role="tab" aria-selected={category === value} key={value} onClick={() => setCategory(value)} className={category === value ? "active" : ""}>{label}</button>
            ))}
          </div>
          <div className="catalog-controls">
            <label className="catalog-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" aria-label="Search products" /></label>
            <select aria-label="Sort products" value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="top_rated">Top rated</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option>
            </select>
            <label className="sale-toggle"><input type="checkbox" checked={onSale} onChange={(event) => setOnSale(event.target.checked)} /> On sale</label>
          </div>
        </div>

        {notice && <div className="shop-toast" role="status">{notice}</div>}
        {error && <div className="shop-error" role="alert"><strong>We couldn’t load the shop.</strong><span>{error}. Check that the API is running, MongoDB is connected, and the product catalog is seeded.</span><button type="button" onClick={() => setRetryKey((value) => value + 1)}>Try again</button></div>}
        {loading ? <div className="catalog-loading"><span className="loading-spinner" /> Loading the collection…</div> : !error && products.length === 0 ? (
          <div className="catalog-empty">
            <span>{hasActiveFilters ? "Nothing in this collection just yet." : "The product catalog is empty. Run npm run seed to load the shop inventory."}</span>
            {hasActiveFilters && <button type="button" onClick={() => { setCategory("ALL"); setOnSale(false); setSearch(""); }}>Clear filters</button>}
          </div>
        ) : !error && (
          <div className="product-grid">
            {products.map((product) => <ProductCard key={product._id} product={product} onAdd={addProduct} />)}
          </div>
        )}
      </section>
    </main>
  );
}

export default ShopPage;
