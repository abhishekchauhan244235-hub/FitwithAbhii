import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, CreditCard, Minus, Plus, ShieldCheck, Trash2, Truck, Wallet } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const emptyAddress = { name: "", phone: "", line1: "", line2: "", city: "", state: "", postalCode: "" };
const money = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

function CartPage() {
  const { cart, loading, updateItem, removeItem, applyCoupon, checkout, refreshCart } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(null);
  const [address, setAddress] = useState(emptyAddress);
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState(null);

  const savings = useMemo(() => {
    if (!cart?.couponCode) return 0;
    if (cart.couponCode === "ABHI20") return Math.round(cart.subtotal * 0.2);
    if (cart.couponCode === "CREATINE15") return Math.round(cart.subtotal * 0.15);
    return couponDiscount || 0;
  }, [cart?.couponCode, cart?.subtotal, couponDiscount]);
  const shipping = cart?.itemCount ? (cart.subtotal - savings >= 2500 ? 0 : 99) : 0;
  const due = Math.max(0, (cart?.subtotal || 0) - savings + shipping);
  const freeShippingProgress = Math.min(100, (Math.max(0, (cart?.subtotal || 0) - savings) / 2500) * 100);
  const remainingForFreeShipping = Math.max(0, 2500 - (cart?.subtotal || 0));

  const handleCoupon = async (event) => {
    event.preventDefault();
    setError("");
    setCouponMessage("");
    try {
      const response = await applyCoupon(couponCode);
      setCouponDiscount(response.coupon.discount);
      setCouponMessage(response.message);
    } catch (requestError) {
      setCouponMessage(requestError.message);
    }
  };

  const handleCheckout = async (event) => {
    event.preventDefault();
    setError("");
    setWorking(true);
    try {
      const order = await checkout({ shippingAddress: address, paymentMethod });
      setReceipt(order);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setWorking(false);
    }
  };

  if (loading) return <main className="storefront cart-page"><div className="catalog-loading"><span className="loading-spinner" /> Loading your bag…</div></main>;
  if (receipt) {
    return (
      <main className="storefront cart-page">
        <section className="order-success">
          <CheckCircle2 size={54} />
          <span className="eyebrow">ORDER CONFIRMED</span>
          <h1>You’re one step closer.</h1>
          <p>Thanks, {receipt.shippingAddress.name}. Your order is confirmed and we’ll get it moving.</p>
          <div className="receipt-number">Order #{receipt._id?.slice(-8).toUpperCase()}</div>
          <div className="receipt-total"><span>Order total</span><strong>{money(receipt.totalPaid)}</strong></div>
          <Link to="/shop" className="hero-shop-cta">Keep exploring <ArrowRight size={17} /></Link>
        </section>
      </main>
    );
  }

  return (
    <main className="storefront cart-page">
      <div className="cart-heading">
        <div><Link to="/shop" className="back-to-shop"><ArrowLeft size={16} /> Back to shop</Link><span className="eyebrow">YOUR BAG</span><h1>Your training essentials.</h1></div>
        <span className="cart-items-count">{cart?.itemCount || 0} items</span>
      </div>
      {!cart?.items?.length ? (
        <section className="empty-cart"><span className="empty-cart-icon">FWA</span><h2>Your bag is taking a rest.</h2><p>Find the essentials that help you show up for your next session.</p><Link to="/shop" className="hero-shop-cta">Explore the shop <ArrowRight size={17} /></Link></section>
      ) : (
        <div className="cart-layout">
          <section className="cart-main">
            <div className="shipping-meter">
              <div className="shipping-meter-copy"><Truck size={18} /><span>{remainingForFreeShipping > 0 ? <>Add <strong>{money(remainingForFreeShipping)}</strong> more to unlock free shipping.</> : <strong>You’ve unlocked free shipping!</strong>}</span></div>
              <div className="shipping-track"><span style={{ width: `${freeShippingProgress}%` }} /></div>
            </div>
            <div className="cart-lines">
              {cart.items.map((item) => (
                <article className={`cart-line ${item.isFreeBogoItem ? "cart-line-gift" : ""}`} key={item.id}>
                  <img src={item.imageUrl} alt="" />
                  <div className="cart-line-info">
                    {item.isFreeBogoItem && <span className="free-gift-tag">FREE BOGO GIFT</span>}
                    <span className="product-brand">{item.brand}</span><h2>{item.name}</h2>
                    <p>{item.flavor} <i /> {item.size}</p>
                    <div className="cart-line-actions">
                      {!item.isFreeBogoItem ? (
                        <>
                          <div className="quantity-stepper">
                            <button type="button" aria-label="Decrease quantity" disabled={item.quantity <= 1 || working} onClick={() => updateItem(item.id, item.quantity - 1).catch((requestError) => setError(requestError.message))}><Minus size={14} /></button>
                            <span>{item.quantity}</span>
                            <button type="button" aria-label="Increase quantity" disabled={item.quantity >= 20 || item.stockCount < (item.quantity + 1) * (cart.items.some((gift) => gift.isFreeBogoItem && gift.productId === item.productId && gift.variantId === item.variantId) ? 2 : 1) || working} onClick={() => updateItem(item.id, item.quantity + 1).catch((requestError) => setError(requestError.message))}><Plus size={14} /></button>
                          </div>
                          <button type="button" className="remove-line" onClick={() => removeItem(item.id).catch((requestError) => setError(requestError.message))} aria-label={`Remove ${item.name}`}><Trash2 size={15} /> Remove</button>
                        </>
                      ) : <span className="gift-included">Gift included with your purchase</span>}
                    </div>
                  </div>
                  <div className="cart-line-price"><strong>{item.isFreeBogoItem ? "FREE" : money(item.unitPrice * item.quantity)}</strong>{item.isFreeBogoItem && <del>{money(item.mrpPrice * item.quantity)}</del>}</div>
                </article>
              ))}
            </div>
            <Link to="/shop" className="continue-shopping"><ArrowLeft size={15} /> Continue shopping</Link>
          </section>

          <aside className="checkout-panel">
            <div className="checkout-panel-head"><div><span className="eyebrow">CHECKOUT</span><h2>Almost yours.</h2></div><ShieldCheck size={23} /></div>
            <form onSubmit={handleCoupon} className="coupon-form">
              <label htmlFor="coupon">Promo code</label>
              <div><input id="coupon" value={couponCode} onChange={(event) => setCouponCode(event.target.value)} placeholder={cart.couponCode || "Enter code"} /><button type="submit">Apply</button></div>
              {couponMessage && <p className={couponDiscount !== null ? "coupon-success" : "coupon-error"} role="status">{couponMessage}</p>}
              <small>Try <button type="button" onClick={() => setCouponCode("ABHI20")}>ABHI20</button> or <button type="button" onClick={() => setCouponCode("CREATINE15")}>CREATINE15</button></small>
            </form>

            <form onSubmit={handleCheckout} className="checkout-form">
              <h3>Delivery details</h3>
              <div className="checkout-fields">
                <label>Name<input required value={address.name} onChange={(event) => setAddress({ ...address, name: event.target.value })} autoComplete="name" /></label>
                <label>Mobile<input required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength="10" value={address.phone} onChange={(event) => setAddress({ ...address, phone: event.target.value.replace(/\D/g, "").slice(0, 10) })} autoComplete="tel" /></label>
                <label className="field-wide">Address line 1<input required value={address.line1} onChange={(event) => setAddress({ ...address, line1: event.target.value })} autoComplete="address-line1" /></label>
                <label className="field-wide">Address line 2 <span>(optional)</span><input value={address.line2} onChange={(event) => setAddress({ ...address, line2: event.target.value })} autoComplete="address-line2" /></label>
                <label>City<input required value={address.city} onChange={(event) => setAddress({ ...address, city: event.target.value })} autoComplete="address-level2" /></label>
                <label>State<input required value={address.state} onChange={(event) => setAddress({ ...address, state: event.target.value })} autoComplete="address-level1" /></label>
                <label>PIN code<input required inputMode="numeric" pattern="[0-9]{6}" maxLength="6" value={address.postalCode} onChange={(event) => setAddress({ ...address, postalCode: event.target.value.replace(/\D/g, "").slice(0, 6) })} autoComplete="postal-code" /></label>
              </div>
              <h3 className="payment-title">Payment method</h3>
              <div className="payment-options">
                {[["UPI", "UPI", Wallet], ["CARD", "Card", CreditCard], ["COD", "Cash on delivery", Truck]].map(([value, label, Icon]) => (
                  <label key={value} className={paymentMethod === value ? "payment-option selected" : "payment-option"}><input type="radio" name="payment" value={value} checked={paymentMethod === value} onChange={() => setPaymentMethod(value)} /><Icon size={16} />{label}</label>
                ))}
              </div>
              {error && <p className="checkout-error" role="alert">{error}</p>}
              <div className="order-totals">
                <div><span>Subtotal</span><strong>{money(cart.subtotal)}</strong></div>
                {savings > 0 && <div className="total-savings"><span>Promo savings</span><strong>−{money(savings)}</strong></div>}
                <div><span>Delivery</span><strong>{shipping ? money(shipping) : "FREE"}</strong></div>
                <div className="grand-total"><span>Total</span><strong>{money(due)}</strong></div>
              </div>
              <button type="submit" className="place-order-button" disabled={working}>{working ? "Confirming your order…" : <>Place order · {money(due)} <ArrowRight size={17} /></>}</button>
              <p className="secure-checkout"><ShieldCheck size={14} /> Secure checkout · Made for India</p>
            </form>
          </aside>
        </div>
      )}
    </main>
  );
}

export default CartPage;
