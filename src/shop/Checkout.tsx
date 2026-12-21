import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { CheckoutSignIn, CheckoutAutofillData } from '../components/CheckoutSignIn';
import { Header } from '../pages/home/components/Header';
import { Footer } from '../pages/home/components/Footer';
import type { Order, PaymentMethod } from '../pages/nine-collection/types';
import { useBag } from './Bag';

export function Checkout() {
  const { lines, setLines, products, loaded, currency, setCurrency } = useBag();
  const [method, setMethod] = useState<PaymentMethod>('cod');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState<Order>();
  const items = lines.map((line) => ({ ...line, product: products.find((p) => p.id === line.id) }));
  const count = items.reduce((n, line) => n + line.quantity, 0);
  const subtotal = items.reduce((n, line) => n + (line.product?.priceUSD || 0) * line.quantity, 0);
  const discount = count >= 2 ? Math.min(subtotal, count * 5) : 0;
  const amount = subtotal - discount;
  const digital = currency === 'SSP' && method !== 'cod';
  const fee = digital ? Math.round(amount * 4000) : 0;
  const total = currency === 'USD' ? '$' + amount : (amount * 8000 + fee).toLocaleString('en-US') + ' SSP';
  const unavailable = items.some(
    ({ quantity, product }) => !product || quantity > Math.min(10, product.stockCount ?? 10),
  );
  function autofill(data: CheckoutAutofillData) {
    setName((old) => old || data.name || '');
    setPhone((old) => old || data.phone || '');
    setEmail((old) => old || data.email);
    setAddress((old) => old || data.address || '');
  }
  function change(id: string, quantity: number) {
    setLines(lines.map((l) => (l.id === id ? { ...l, quantity } : l)).filter((l) => l.quantity > 0));
    setError('');
  }
  function details() {
    return [name, phone, address].every((value) => value.trim());
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy || !loaded || unavailable || !items.length) return;
    if (!details()) {
      setError('Please enter your name, phone and delivery address.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: name,
          customerPhone: phone,
          customerEmail: email,
          deliveryCity: 'Juba',
          deliveryAddress: address,
          paymentMethod: method,
          currency,
          notes,
          storeSlug: items[0].product.collectionSlug,
          bundleName: [...new Set(lines.map((l) => l.bundleName).filter(Boolean))].join(', '),
          items: items.map((l) => ({ productId: l.id, quantity: l.quantity })),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success || !data.order?.id) {
        setError(data.error || 'Could not confirm your order. Please contact us on WhatsApp.');
        return;
      }
      setOrder(data.order);
      setLines([]);
      window.scrollTo(0, 0);
    } catch {
      setError('We could not confirm your order. Check with us on WhatsApp before trying again.');
    } finally {
      setBusy(false);
    }
  }
  function whatsapp() {
    if (!details()) {
      setError('Enter your name, phone and delivery address first.');
      return;
    }
    const message = [
      'Hello Juba Fashion Hub! I would like to order:',
      ...items.map((l) => l.quantity + ' × ' + l.product.name),
      total + ' · ' + method,
      name,
      phone,
      address + ', Juba',
      notes,
    ].join('\n');
    window.open(
      'https://wa.me/211911267703?text=' + encodeURIComponent(message),
      '_blank',
      'noopener,noreferrer',
    );
  }
  return (
    <div className="store">
      <Header />
      <main className="shop-wrap checkout">
        {order ? (
          <div className="confirmation">
            <CheckCircle2 size={48} />
            <h1>Order received</h1>
            <p>
              Thank you, {order.customerName}. Your order reference is <b>{order.id}</b>.
            </p>
            <p>
              {order.deliveryAddress} ·{' '}
              {order.currency === 'SSP' ? order.totalSSP.toLocaleString() + ' SSP' : '$' + order.totalUSD}
            </p>
            <Link className="shop-button" to="/">
              Continue shopping
            </Link>
          </div>
        ) : !lines.length ? (
          <div className="confirmation">
            <h1>Your bag is empty</h1>
            <Link className="shop-button" to="/category/all">
              Shop all products
            </Link>
          </div>
        ) : (
          <>
            <h1>Checkout</h1>
            <form id="checkout" onSubmit={submit} />
            <div className="checkout-grid">
              <fieldset disabled={busy}>
                <h2>Delivery details</h2>
                <CheckoutSignIn onAutofill={autofill} />
                <label>
                  Full name
                  <input
                    form="checkout"
                    required
                    autoComplete="name"
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your first and last name"
                  />
                </label>
                <label>
                  Phone number
                  <input
                    form="checkout"
                    type="tel"
                    required
                    autoComplete="tel"
                    maxLength={40}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+211   Mobile number"
                  />
                </label>
                <label>
                  Email (optional)
                  <input
                    form="checkout"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="For your order history"
                  />
                </label>
                <label>
                  Delivery address in Juba
                  <input
                    form="checkout"
                    required
                    maxLength={300}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Area, street and nearest landmark"
                  />
                </label>
                <label>
                  Delivery notes (optional)
                  <input
                    form="checkout"
                    maxLength={500}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Directions for your rider"
                  />
                </label>
                <h2>Payment</h2>
                <div className="currencies">
                  {(['USD', 'SSP'] as const).map((c) => (
                    <button
                      key={c}
                      aria-pressed={currency === c}
                      onClick={() => {
                        setCurrency(c);
                        if (c === 'USD' && method === 'm-gurush') setMethod('cod');
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                {(['cod', 'm-gurush', 'bank_transfer'] as const).map((value, i) =>
                  value === 'm-gurush' && currency === 'USD' ? null : (
                    <label className="method" key={value}>
                      <input
                        type="radio"
                        name="payment"
                        checked={method === value}
                        onChange={() => setMethod(value)}
                      />
                      {['Cash on delivery', 'm-GURUSH', 'Bank transfer'][i]}
                    </label>
                  ),
                )}
                <p>SSP digital payments include a 50% fee. Cash delivery is free.</p>
              </fieldset>
              <fieldset disabled={busy} className="summary">
                <h2>Order summary</h2>
                {items.map(({ id, product, quantity }) => (
                  <article key={id}>
                    {product && <img src={product.image} alt="" />}
                    <div>
                      <b>{product?.name || 'Unavailable product'}</b>
                      <p>
                        {product?.volume} · ${product?.priceUSD} each
                      </p>
                      <div className="stepper">
                        <button
                          aria-label="Decrease"
                          disabled={quantity === 1}
                          onClick={() => change(id, quantity - 1)}
                        >
                          <Minus />
                        </button>
                        {quantity}
                        <button
                          aria-label="Increase"
                          disabled={!product || quantity >= Math.min(10, product.stockCount ?? 10)}
                          onClick={() => change(id, quantity + 1)}
                        >
                          <Plus />
                        </button>
                        <button aria-label="Remove" onClick={() => change(id, 0)}>
                          <Trash2 />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
                <div className="bill">
                  Subtotal <b>${subtotal}</b>
                </div>
                {discount > 0 && (
                  <div className="bill">
                    Bundle savings <b>−${discount}</b>
                  </div>
                )}
                <div className="bill">
                  Delivery in Juba <b>Free</b>
                </div>
                {digital && (
                  <div className="bill">
                    Digital fee (50%) <b>{fee.toLocaleString()} SSP</b>
                  </div>
                )}
                <div className="bill">
                  <strong>Total</strong>
                  <strong>{total}</strong>
                </div>
                {currency === 'USD' && (
                  <p className="text-right">{(amount * 8000).toLocaleString()} SSP cash equivalent</p>
                )}
              </fieldset>
              <div className="submit-order">
                {unavailable && loaded && (
                  <p role="alert">Reduce the quantity or remove unavailable items.</p>
                )}
                {error && <p role="alert">{error}</p>}
                <button
                  form="checkout"
                  type="submit"
                  className="shop-button"
                  disabled={busy || unavailable || !loaded}
                >
                  {busy ? 'Placing order…' : 'Place order · ' + total}
                </button>
                <button
                  className="shop-button soft"
                  disabled={busy || unavailable || !loaded}
                  onClick={whatsapp}
                >
                  Order on WhatsApp
                </button>
                <Link to="/category/all">Continue shopping</Link>
              </div>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
