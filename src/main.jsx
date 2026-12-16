import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Search, ShoppingCart, Menu, X, Heart, ChevronRight,
  Headphones, Laptop, Smartphone, Watch, Camera, Gamepad2,
  Truck, ShieldCheck, RefreshCw, Store, Plus, Minus,
  Zap, Star, ArrowRight, User, Package, Trash2
} from 'lucide-react';
import '../style.css';
  Search, ShoppingCart, Menu, X, Heart, ChevronRight,
  Headphones, Laptop, Smartphone, Watch, Camera, Gamepad2,
  Truck, ShieldCheck, RefreshCw, Store, Plus, Minus,
  Zap, Star, ArrowRight, User, Package, Trash2
} from 'lucide-react';
import '../style.css';

const products = [
  {id:1,name:'Wireless Noise Cancelling Headphones',category:'Audio',price:3290,old:4590,rating:4.8,tag:'BEST SELLER',emoji:'🎧',color:'#e9e3ff'},
  {id:2,name:'Smart Watch Series 8',category:'Wearables',price:2490,old:3490,rating:4.7,tag:'HOT DEAL',emoji:'⌚',color:'#e1f1ee'},
  {id:3,name:'Ultra Slim Laptop 15.6-inch',category:'Computers',price:58900,old:64900,rating:4.9,tag:'TOP PICK',emoji:'💻',color:'#e4edf9'},
  {id:4,name:'Pro Wireless Gaming Controller',category:'Gaming',price:3890,old:4990,rating:4.6,tag:'',emoji:'🎮',color:'#fce8df'},
  {id:5,name:'Smartphone X 128GB',category:'Mobiles',price:28990,old:32990,rating:4.8,tag:'NEW',emoji:'📱',color:'#e8efff'},
  {id:6,name:'Portable Bluetooth Speaker',category:'Audio',price:1790,old:2290,rating:4.5,tag:'',emoji:'🔊',color:'#fff0d9'},
  {id:7,name:'Mirrorless Digital Camera',category:'Cameras',price:72900,old:79900,rating:4.9,tag:'PREMIUM',emoji:'📷',color:'#e8e8e8'},
  {id:8,name:'Fast Charging Power Bank',category:'Accessories',price:1490,old:1990,rating:4.6,tag:'',emoji:'🔋',color:'#e5f2e7'}
];

const categories = [
  {name:'Mobiles',icon:Smartphone,count:'Phones & tablets'},
  {name:'Computers',icon:Laptop,count:'Laptops & PCs'},
  {name:'Audio',icon:Headphones,count:'Headphones & speakers'},
  {name:'Wearables',icon:Watch,count:'Watches & bands'},
  {name:'Cameras',icon:Camera,count:'Photo & video'},
  {name:'Gaming',icon:Gamepad2,count:'Gaming gear'}
];

const money = n => '৳' + n.toLocaleString('en-BD');

function App() {
  const [query,setQuery] = useState('');
  const [category,setCategory] = useState('All');
  const [cart,setCart] = useState([]);
  const [cartOpen,setCartOpen] = useState(false);
  const [menuOpen,setMenuOpen] = useState(false);
  const [liked,setLiked] = useState([]);
  const [notice,setNotice] = useState('');

  const filtered = useMemo(() =>
    products.filter(p =>
      (category === 'All' || p.category === category) &&
      p.name.toLowerCase().includes(query.toLowerCase())
    ), [category,query]);

  const total = cart.reduce((s,p) => s + p.price*p.qty,0);
  const count = cart.reduce((s,p) => s + p.qty,0);

  const showNotice = message => {
    setNotice(message);
    setTimeout(() => setNotice(''),2500);
  };

  const add = p => {
    setCart(old => {
      const found = old.find(x => x.id === p.id);
      return found
        ? old.map(x => x.id === p.id ? {...x,qty:x.qty+1} : x)
        : [...old,{...p,qty:1}];
    });
    showNotice(p.name + ' added to cart');
  };

  const changeQty = (id,delta) =>
    setCart(old => old.map(p =>
      p.id === id ? {...p,qty:p.qty+delta} : p
    ).filter(p => p.qty > 0));

  const toggleLike = id =>
    setLiked(old => old.includes(id)
      ? old.filter(x => x !== id)
      : [...old,id]);

  return (
    <div className="voltix-app">
      <div className="topline">
        Free delivery on orders over ৳3,000
        <span> | </span>
        Easy returns within 7 days
      </div>

      <header className="header">
        <div className="nav wrap">
          <button className="iconbtn mobileMenu" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X/> : <Menu/>}
          </button>

          <a className="brand" href="#">
            <span className="brandmark"><Zap size={22} fill="white"/></span>
            <span>VOLTIX<small>SMART TECH. BETTER LIFE.</small></span>
          </a>

          <div className="search">
            <Search size={19}/>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search mobiles, laptops, headphones..."
            />
            <button onClick={() => document.getElementById('products')?.scrollIntoView({behavior:'smooth'})}>
              Search
            </button>
          </div>

          <div className="navactions">
            <button className="iconbtn" onClick={() => showNotice('Wishlist: '+liked.length+' saved items')}>
              <Heart/><span className="hideSmall">Wishlist</span>
            </button>
            <button className="cartbtn" onClick={() => setCartOpen(true)}>
              <ShoppingCart/><span>Cart</span><b>{count}</b>
            </button>
          </div>
        </div>

        <nav className={'subnav '+(menuOpen ? 'show' : '')}>
          <div className="wrap subnavinner">
            <a href="#categories">Categories</a>
            <a href="#deals">Flash Deals</a>
            <a href="#products">Best Sellers</a>
            <a href="#seller">Become a Seller</a>
            <a href="#footer">Help Center</a>
            <span className="navnote">⚡ Smart deals, every day</span>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero wrap">
          <div className="herotext">
            <div className="eyebrow"><span></span> THE FUTURE OF SHOPPING</div>
            <h1>Upgrade your<br/><em>everyday tech.</em></h1>
            <p>Discover the latest gadgets, trusted electronics and everyday essentials — all in one place.</p>

            <div className="herobuttons">
              <a className="primary" href="#products">Explore products <ArrowRight size={17}/></a>
              <a className="secondary" href="#categories">Browse categories</a>
            </div>

            <div className="herofoot">
              <div><b>10K+</b><small>Tech lovers</small></div>
              <div><b>500+</b><small>Products to explore</small></div>
              <div><b>24/7</b><small>Online shopping</small></div>
            </div>
          </div>

          <div className="heroart">
            <div className="orangeorb"></div>
            <div className="floatlabel labeltop">NEW ARRIVALS <span>✦</span></div>
            <div className="device laptop">💻</div>
            <div className="device phone">📱</div>
            <div className="device headphones">🎧</div>
            <div className="floatlabel labelbottom">TECH THAT MOVES YOU <Zap size={15}/></div>
          </div>
        </section>

        <section className="benefits wrap">
          <div><Truck/><span><b>Fast delivery</b><small>Across Bangladesh</small></span></div>
          <div><ShieldCheck/><span><b>Trusted products</b><small>Quality you can count on</small></span></div>
          <div><RefreshCw/><span><b>Easy returns</b><small>Simple return process</small></span></div>
          <div><Store/><span><b>Local sellers</b><small>Shop from verified stores</small></span></div>
        </section>

        <section id="categories" className="section wrap">
          <div className="sectionhead">
            <div><span className="kicker">FIND YOUR NEXT FAVORITE</span><h2>Shop by category</h2></div>
            <a href="#products">View all <ChevronRight size={17}/></a>
          </div>

          <div className="categorygrid">
            {categories.map(c => (
              <button
                className={'category '+(category===c.name?'active':'')}
                key={c.name}
                onClick={() => {
                  setCategory(c.name);
                  document.getElementById('products')?.scrollIntoView({behavior:'smooth'});
                }}
              >
                <span className="caticon"><c.icon size={26}/></span>
                <b>{c.name}</b>
                <small>{c.count}</small>
              </button>
            ))}
          </div>
        </section>

        <section id="deals" className="deal wrap">
          <div>
            <span className="kicker light">LIMITED TIME OFFERS</span>
            <h2>Big tech. <em>Better prices.</em></h2>
            <p>Find great deals on the gadgets you have been waiting for.</p>
            <a href="#products" className="dealbtn">Shop the deals <ArrowRight size={17}/></a>
          </div>
          <div className="dealvisual">
            <span>UP TO</span>
            <strong>40<sup>%</sup></strong>
            <b>OFF SELECTED GEAR</b>
            <div className="dealemoji">🎧　⌚　📱</div>
          </div>
        </section>

        <section id="products" className="section wrap products">
          <div className="sectionhead">
            <div>
              <span className="kicker">HANDPICKED FOR YOU</span>
              <h2>{category==='All'?'Popular right now':category+' essentials'}</h2>
            </div>
            <div className="filters">
              <button className={category==='All'?'selected':''} onClick={() => setCategory('All')}>
                All products
              </button>
            </div>
          </div>

          {filtered.length ? (
            <div className="productgrid">
              {filtered.map(p => (
                <article className="product" key={p.id}>
                  <div className="productvisual" style={{background:p.color}}>
                    {p.tag && <span className="tag">{p.tag}</span>}
                    <button
                      className={'heart '+(liked.includes(p.id)?'liked':'')}
                      onClick={() => toggleLike(p.id)}
                      aria-label="Add to wishlist"
                    >
                      <Heart size={18} fill={liked.includes(p.id)?'currentColor':'none'}/>
                    </button>
                    <span className="productemoji">{p.emoji}</span>
                  </div>

                  <div className="productinfo">
                    <small className="prodcat">{p.category}</small>
                    <h3>{p.name}</h3>
                    <div className="rating">
                      <Star size={14} fill="#f59e0b" stroke="#f59e0b"/>
                      {p.rating} <span>· In stock</span>
                    </div>
                    <div className="price"><b>{money(p.price)}</b><del>{money(p.old)}</del></div>
                    <button className="addbtn" onClick={() => add(p)}>
                      <Plus size={16}/> Add to cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty">No products found. Try another search.</div>
          )}
        </section>

        <section id="seller" className="seller wrap">
          <div className="sellericon"><Store size={34}/></div>
          <div>
            <span className="kicker">GROW WITH VOLTIX</span>
            <h2>Have products to sell?</h2>
            <p>Join our seller community and bring your electronics to more customers.</p>
          </div>
          <a className="primary" href="mailto:sellers@voltix.example?subject=Become%20a%20Voltix%20Seller">
            Become a seller <ArrowRight size={17}/>
          </a>
        </section>
      </main>

      <footer id="footer">
        <div className="wrap footergrid">
          <div>
            <a className="brand footerbrand" href="#">
              <span className="brandmark"><Zap size={22} fill="white"/></span>
              <span>VOLTIX<small>SMART TECH. BETTER LIFE.</small></span>
            </a>
            <p>Your destination for smart electronics, useful gadgets and better everyday tech.</p>
          </div>
          <div><b>Explore</b><a href="#categories">Categories</a><a href="#deals">Flash deals</a><a href="#products">Popular products</a></div>
          <div><b>For sellers</b><a href="#seller">Become a seller</a><a href="mailto:hello@voltix.example">Seller support</a></div>
          <div><b>Need help?</b><a href="mailto:hello@voltix.example">Contact us</a><a href="#footer">Shipping & returns</a><a href="#footer">Privacy policy</a></div>
        </div>
        <div className="wrap copyright">
          © 2026 Voltix. All rights reserved.
          <span>Demo storefront — sample products and prices.</span>
        </div>
      </footer>

      {notice && <div className="toast">{notice}</div>}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="cartpanel" onClick={e => e.stopPropagation()}>
            <div className="carthead">
              <h2>Your cart ({count})</h2>
              <button className="iconbtn" onClick={() => setCartOpen(false)}><X/></button>
            </div>

            {cart.length ? (
              <>
                <div className="cartitems">
                  {cart.map(p => (
                    <div className="cartitem" key={p.id}>
                      <span className="cartemoji">{p.emoji}</span>
                      <div className="cartdesc">
                        <b>{p.name}</b>
                        <strong>{money(p.price)}</strong>
                        <div className="qty">
                          <button onClick={() => changeQty(p.id,-1)}><Minus size={13}/></button>
                          <span>{p.qty}</span>
                          <button onClick={() => changeQty(p.id,1)}><Plus size={13}/></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="carttotal">
                  <div><span>Subtotal</span><b>{money(total)}</b></div>
                  <small>Delivery fee calculated at checkout.</small>
                  <button onClick={() => showNotice('Checkout needs backend and payment setup.')}>
                    Proceed to checkout <ArrowRight size={17}/>
                  </button>
                </div>
              </>
            ) : (
              <div className="cartempty">
                <ShoppingCart size={42}/>
                <h3>Your cart is empty</h3>
                <p>Add something you love to get started.</p>
                <button className="primary" onClick={() => setCartOpen(false)}>Continue shopping</button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App/>);
