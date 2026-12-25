import { useMemo, useState } from "react";
import { Check, ShoppingBag, Star } from "lucide-react";

const money = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

function ProductCard({ product, onAdd }) {
  const [flavor, setFlavor] = useState(product.variants[0]?.flavor || "");
  const [size, setSize] = useState(product.variants[0]?.size || "");
  const [added, setAdded] = useState(false);
  const [addError, setAddError] = useState("");
  const flavors = [...new Set(product.variants.map((variant) => variant.flavor))];
  const sizes = [...new Set(product.variants.filter((variant) => variant.flavor === flavor).map((variant) => variant.size))];
  const selectedVariant = useMemo(
    () => product.variants.find((variant) => variant.flavor === flavor && variant.size === size)
      || product.variants.find((variant) => variant.flavor === flavor),
    [product.variants, flavor, size]
  );
  const discount = selectedVariant && selectedVariant.mrpPrice > selectedVariant.salePrice
    ? Math.round((1 - selectedVariant.salePrice / selectedVariant.mrpPrice) * 100)
    : 0;

  const handleAdd = async () => {
    if (!selectedVariant || selectedVariant.stockCount < (product.isBogo ? 2 : 1)) return;
    setAddError("");
    try {
      const succeeded = await onAdd(product, selectedVariant);
      if (!succeeded) return;
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1800);
    } catch (error) {
      setAddError(error.message);
    }
  };

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.imageUrl} alt="" className="product-image" loading="lazy" />
        {product.saleTag && <span className={`product-badge ${product.isBogo ? "product-badge-bogo" : ""}`}>{product.saleTag}</span>}
        <span className="product-category">{product.category.replaceAll("_", " ")}</span>
      </div>
      <div className="product-details">
        <p className="product-brand">{product.brand}</p>
        <h3>{product.name}</h3>
        <div className="product-rating" aria-label={`${product.rating} out of 5 stars`}>
          <Star size={14} fill="currentColor" />
          <strong>{product.rating.toFixed(1)}</strong>
          <span>({product.reviewCount})</span>
        </div>
        {flavors.length > 1 && (
          <div className="product-option">
            <span>Flavour</span>
            <div className="option-pills">
              {flavors.map((option) => (
                <button
                  type="button"
                  key={option}
                  className={`option-pill ${flavor === option ? "selected" : ""}`}
                  onClick={() => {
                    setFlavor(option);
                    setSize(product.variants.find((variant) => variant.flavor === option)?.size || "");
                  }}
                  aria-pressed={flavor === option}
                >{option}</button>
              ))}
            </div>
          </div>
        )}
        {sizes.length > 1 && (
          <div className="product-option">
            <span>Size</span>
            <div className="option-pills">
              {sizes.map((option) => (
                <button
                  type="button"
                  key={option}
                  className={`option-pill ${size === option ? "selected" : ""}`}
                  onClick={() => setSize(option)}
                  aria-pressed={size === option}
                >{option}</button>
              ))}
            </div>
          </div>
        )}
        <div className="product-buy-row">
          <div className="product-price">
            <strong>{money(selectedVariant?.salePrice)}</strong>
            {selectedVariant?.mrpPrice > selectedVariant?.salePrice && <del>{money(selectedVariant.mrpPrice)}</del>}
            {discount > 0 && <span className="discount-label">{discount}% off</span>}
          </div>
          <span className={`stock-label ${selectedVariant?.stockCount > 0 ? "" : "out-of-stock"}`}>
            {selectedVariant?.stockCount > 0 ? `${selectedVariant.stockCount} in stock` : "Sold out"}
          </span>
        </div>
        {product.isBogo && <p className="bogo-note">Buy one, get one free — gift added automatically.</p>}
        {addError && <p className="bogo-note" role="alert">{addError}</p>}
        <button
          type="button"
          className={`add-to-cart ${added ? "added" : ""}`}
          onClick={handleAdd}
          disabled={!selectedVariant || selectedVariant.stockCount < (product.isBogo ? 2 : 1)}
        >
          {added ? <><Check size={17} /> Added to bag</> : <><ShoppingBag size={17} /> Add to bag</>}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
