import { useEffect, useState } from "react";
import { ArrowRight, ClipboardList, LogOut, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const money = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

function AccountPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const firstName = user?.name?.trim().split(/\s+/)[0];
  const greetingName = firstName
    ? `${firstName[0].toUpperCase()}${firstName.slice(1).toLowerCase()}`
    : "there";
  useEffect(() => {
    api.get("/v1/orders").then(({ data }) => setOrders(data.orders || [])).catch((requestError) => setError(requestError.message));
  }, []);

  return (
    <main className="storefront account-page">
      <section className="account-heading"><div className="account-avatar"><UserRound size={25} /></div><div><span className="eyebrow">YOUR ACCOUNT</span><h1>Hey, {greetingName}</h1><p>{user?.email}</p></div><button type="button" onClick={() => { logout(); navigate("/"); }}><LogOut size={15} /> Sign out</button></section>
      <section className="account-orders"><div className="section-title-row"><div><span className="eyebrow">YOUR TRAINING ESSENTIALS</span><h2>Order history</h2></div><Link to="/shop">Shop the collection <ArrowRight size={15} /></Link></div>
        {error && <p className="stack-error" role="alert">{error}</p>}
        {!error && !orders.length && <div className="empty-orders"><ClipboardList size={28} /><h3>No orders yet.</h3><p>Your next training essential is waiting.</p><Link to="/shop" className="hero-shop-cta">Visit the shop <ArrowRight size={15} /></Link></div>}
        {orders.map((order) => <article className="order-history-row" key={order._id}><div><strong>#{order._id.slice(-8).toUpperCase()}</strong><span>{new Date(order.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}</span></div><div><strong>{order.items.length} products</strong><span>{order.status} · {order.paymentMethod}</span></div><strong>{money(order.totalPaid)}</strong></article>)}
      </section>
    </main>
  );
}

export default AccountPage;
