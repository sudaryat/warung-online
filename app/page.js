"use client";

import { useMemo, useState } from "react";
import { store, categories } from "./data/menu";

function formatRupiah(n) {
  return "Rp" + n.toLocaleString("id-ID");
}

export default function Home() {
  const [cart, setCart] = useState({}); // { itemId: qty }
  const [panelOpen, setPanelOpen] = useState(false);
  const [note, setNote] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [orderType, setOrderType] = useState("delivery"); // "delivery" | "pickup"
  const [paymentMethod, setPaymentMethod] = useState(
    store.paymentMethods[0]?.label || ""
  );

  const allItems = useMemo(
    () => categories.flatMap((c) => c.items),
    []
  );

  const cartEntries = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = allItems.find((i) => i.id === id);
        return item ? { ...item, qty } : null;
      })
      .filter(Boolean);
  }, [cart, allItems]);

  const totalQty = cartEntries.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cartEntries.reduce((sum, i) => sum + i.qty * i.price, 0);

  function addItem(id) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }

  function changeQty(id, delta) {
    setCart((prev) => {
      const next = { ...prev };
      const qty = (next[id] || 0) + delta;
      if (qty <= 0) {
        delete next[id];
      } else {
        next[id] = qty;
      }
      return next;
    });
  }

  function removeItem(id) {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function buildWhatsappMessage() {
    const lines = [];
    lines.push(`Halo ${store.name}, saya mau pesan:`);
    lines.push("");
    cartEntries.forEach((i) => {
      lines.push(`${i.qty}x ${i.name} - ${formatRupiah(i.qty * i.price)}`);
    });
    lines.push("");
    lines.push(`Total: ${formatRupiah(totalPrice)}`);
    lines.push(
      `Metode: ${
        orderType === "pickup" ? "Ambil di lokasi" : "Diantar ke rumah"
      }`
    );
    if (customerName.trim()) {
      lines.push(`Atas nama: ${customerName.trim()}`);
    }
    lines.push(`Pembayaran: ${paymentMethod}`);
    if (orderType === "delivery") {
      lines.push(`Alamat: ${note.trim() || "-"}`);
    } else if (note.trim()) {
      lines.push(`Catatan: ${note.trim()}`);
    }
    return lines.join("\n");
  }

  const needsAddress = orderType === "delivery" && note.trim().length === 0;

  function sendToWhatsapp() {
    const text = encodeURIComponent(buildWhatsappMessage());
    const url = `https://wa.me/${store.whatsappNumber}?text=${text}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="page">
      <header className="site-header">
        <div className="wrap brand">
          <h1>{store.name}</h1>
        </div>
        <div className="wrap">
          <p className="tagline">{store.tagline}</p>
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <span className="hero-badge">Pesan &amp; kirim ke WhatsApp</span>
          <h2>
            Pilih menunya, <em>kami yang antar.</em>
          </h2>
          <p>
            Tambahkan menu favoritmu ke keranjang, lalu kirim pesanan
            langsung ke WhatsApp kami — tanpa perlu telepon atau ketik manual.
          </p>
          <a href="#menu" className="hero-cta">
            Lihat menu ↓
          </a>
        </div>
      </section>

      <main className="menu-section" id="menu">
        <div className="wrap">
          <nav className="category-nav" aria-label="Kategori menu">
            {categories.map((c) => (
              <a key={c.id} href={`#cat-${c.id}`}>
                {c.label}
              </a>
            ))}
          </nav>

          {categories.map((cat) => (
            <div className="category-block" id={`cat-${cat.id}`} key={cat.id}>
              <h3>{cat.label}</h3>
              <p className="count">{cat.items.length} menu</p>

              {cat.items.map((item) => {
                const qty = cart[item.id] || 0;
                return (
                  <div className="menu-item" key={item.id}>
                    <img
                      className="item-photo"
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                    />
                    <div className="item-text">
                      <div className="item-row">
                        <span className="name">{item.name}</span>
                        <span className="dots" aria-hidden="true" />
                        <span className="price">
                          {formatRupiah(item.price)}
                        </span>
                      </div>
                    </div>

                    {qty === 0 ? (
                      <button
                        className="add-btn"
                        onClick={() => addItem(item.id)}
                        aria-label={`Tambah ${item.name}`}
                      >
                        +
                      </button>
                    ) : (
                      <div className="qty-control">
                        <button
                          onClick={() => changeQty(item.id, -1)}
                          aria-label={`Kurangi ${item.name}`}
                        >
                          −
                        </button>
                        <span className="qty-num">{qty}</span>
                        <button
                          onClick={() => changeQty(item.id, 1)}
                          aria-label={`Tambah ${item.name}`}
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        <div className="wrap">
          <hr className="divider" />
        </div>
        <div className="wrap">
          <p style={{ textAlign: "center", margin: 0 }}>
            {store.hours} · {store.area}
          </p>
        </div>
      </main>

      {totalQty > 0 && !panelOpen && (
        <button className="cart-fab" onClick={() => setPanelOpen(true)}>
          Keranjang
          <span className="badge">
            {totalQty} item · {formatRupiah(totalPrice)}
          </span>
        </button>
      )}

      {panelOpen && (
        <div
          className="receipt-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPanelOpen(false);
          }}
        >
          <div className="receipt-panel">
            <button
              className="close-receipt"
              onClick={() => setPanelOpen(false)}
              aria-label="Tutup keranjang"
            >
              ×
            </button>
            <div className="receipt-head">
              <h4>{store.name}</h4>
              <p>Struk Pesanan</p>
            </div>

            {cartEntries.length === 0 ? (
              <p className="receipt-empty">
                Keranjang masih kosong. Tambahkan menu dulu ya.
              </p>
            ) : (
              <>
                {cartEntries.map((i) => (
                  <div className="receipt-line" key={i.id}>
                    <div className="rl-top">
                      <span className="rl-name">{i.name}</span>
                      <span>{formatRupiah(i.qty * i.price)}</span>
                    </div>
                    <div className="rl-controls">
                      <div className="qty-control">
                        <button onClick={() => changeQty(i.id, -1)}>−</button>
                        <span className="qty-num">{i.qty}</span>
                        <button onClick={() => changeQty(i.id, 1)}>+</button>
                      </div>
                      <button
                        className="remove-link"
                        onClick={() => removeItem(i.id)}
                      >
                        hapus
                      </button>
                    </div>
                  </div>
                ))}

                <div className="receipt-total">
                  <span>Total</span>
                  <span>{formatRupiah(totalPrice)}</span>
                </div>

                <div className="note-field">
                  <label>Metode pengambilan</label>
                  <div className="order-type-toggle">
                    <button
                      type="button"
                      className={orderType === "delivery" ? "active" : ""}
                      onClick={() => setOrderType("delivery")}
                    >
                      🛵 Antar ke Rumah
                    </button>
                    <button
                      type="button"
                      className={orderType === "pickup" ? "active" : ""}
                      onClick={() => setOrderType("pickup")}
                    >
                      🏠 Ambil di Lokasi
                    </button>
                  </div>
                </div>

                <div className="note-field">
                  <label htmlFor="customerName">Nama kamu (opsional)</label>
                  <input
                    id="customerName"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama untuk pesanan"
                  />
                </div>

                <div className="note-field">
                  <label htmlFor="note">
                    {orderType === "delivery"
                      ? "Alamat lengkap (untuk diantar)"
                      : "Catatan (opsional)"}
                  </label>
                  <textarea
                    id="note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={
                      orderType === "delivery"
                        ? "Contoh: Jl. Melati No. 5, dekat masjid, Palembang"
                        : "Contoh: jam mau ambil, tidak pedas, dsb"
                    }
                  />
                </div>

                {orderType === "pickup" && (
                  <p className="pickup-hint">
                    Ambil langsung di {store.area}. Kami infokan alamat
                    lengkap &amp; jam ambil lewat WhatsApp.
                  </p>
                )}

                <div className="note-field">
                  <label>Metode Pembayaran</label>
                  <div className="payment-scroll">
                    {store.paymentMethods.map((pm) => (
                      <button
                        type="button"
                        className={
                          "payment-chip" +
                          (paymentMethod === pm.label ? " active" : "")
                        }
                        key={pm.label}
                        onClick={() => setPaymentMethod(pm.label)}
                      >
                        <span className="pm-label">{pm.label}</span>
                        {pm.detail && (
                          <span className="pm-detail">{pm.detail}</span>
                        )}
                      </button>
                    ))}
                  </div>
                  <p className="payment-hint">
                    Pilih salah satu, nanti detail rekening/QRIS/nomor
                    e-wallet kami kirim lewat WhatsApp.
                  </p>
                </div>

                <button
                  className="wa-button"
                  onClick={sendToWhatsapp}
                  disabled={needsAddress}
                >
                  {needsAddress
                    ? "Isi alamat dulu ya"
                    : "Kirim Pesanan ke WhatsApp"}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
