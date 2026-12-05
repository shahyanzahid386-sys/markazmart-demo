import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search, ShoppingCart, Heart, User, Menu, X, ChevronRight, ChevronLeft,
  Star, Truck, ShieldCheck, RotateCcw, Headphones, Flame, Zap, Tag,
  Package, CheckCircle2, Clock, MapPin, Phone, Mail, CreditCard, Banknote,
  Plus, Minus, Trash2, Edit3, Eye, Filter, SlidersHorizontal, ArrowUpDown,
  LayoutDashboard, Box, Layers, ShoppingBag, Users, Settings, LogOut,
  TrendingUp, DollarSign, AlertCircle, Check, Sparkles, Lock, Store,
  BarChart3, Image as ImageIcon, RefreshCw, ExternalLink, Award, Send, HelpCircle
} from 'lucide-react';

// ============================================================================
// UTILITY HELPERS & INITIAL SEED DATA
// ============================================================================

const formatPKR = (amount) => `Rs ${Number(amount || 0).toLocaleString('en-PK')}`;

const calcDiscountPercent = (regular, discounted) => {
  if (!regular || regular <= discounted) return 0;
  return Math.round(((regular - discounted) / regular) * 100);
};

const slugify = (str) =>
  String(str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

const INITIAL_CATEGORIES = [
  {
    id: 'cat-1',
    name: 'Electronics & Gadgets',
    slug: 'electronics-gadgets',
    icon: '📱',
    metaTitle: 'Buy Original Electronics & Smart Gadgets Online in Pakistan',
    metaDescription: 'Explore official smartwatches, wireless earbuds, power banks, and mobile accessories with 1-year brand warranty and Cash on Delivery.',
    subcategories: [
      { id: 'sub-101', name: 'Smartwatches & Wearables' },
      { id: 'sub-102', name: 'Wireless Earbuds & Audio' },
      { id: 'sub-103', name: 'Power Banks & Chargers' }
    ]
  },
  {
    id: 'cat-2',
    name: 'Fashion & Apparel',
    slug: 'fashion-apparel',
    icon: '👗',
    metaTitle: 'Trendy Men & Women Fashion Apparel — Direct Store Collection',
    metaDescription: 'Discover luxury unstitched & stitched lawn suits, everyday casual tees, and seasonal outerwear crafted with premium fabrics.',
    subcategories: [
      { id: 'sub-201', name: 'Women Unstitched & Stitched' },
      { id: 'sub-202', name: 'Men Casual & Formal Wear' }
    ]
  },
  {
    id: 'cat-3',
    name: 'Beauty & Skincare',
    slug: 'beauty-skincare',
    icon: '✨',
    metaTitle: '100% Authentic Skincare, Serums & Fragrances',
    metaDescription: 'Shop dermatologist-tested Vitamin C serums, organic herbal skincare, and signature luxury perfumes.',
    subcategories: [
      { id: 'sub-301', name: 'Serums & Moisturizers' },
      { id: 'sub-302', name: 'Perfumes & Body Mists' }
    ]
  },
  {
    id: 'cat-4',
    name: 'Home & Living',
    slug: 'home-living',
    icon: '🏡',
    metaTitle: 'Modern Home Decor, Kitchen Essentials & Smart Lighting',
    metaDescription: 'Upgrade your living space with minimalist LED lamps, kitchen organizers, and premium home furnishings.',
    subcategories: [
      { id: 'sub-401', name: 'Smart Lighting & Decor' },
      { id: 'sub-402', name: 'Kitchen & Dining' }
    ]
  },
  {
    id: 'cat-5',
    name: 'Sports & Outdoors',
    slug: 'sports-outdoors',
    icon: '🏋️',
    metaTitle: 'Fitness Gear, Gym Accessories & Outdoor Equipment',
    metaDescription: 'Stay active with insulated steel flasks, resistance training kits, and durable travel backpacks.',
    subcategories: [
      { id: 'sub-501', name: 'Fitness & Gym Gear' },
      { id: 'sub-502', name: 'Travel & Hydration' }
    ]
  }
];

const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Zero Lifestyle Armor Pro AMOLED Smartwatch',
    slug: 'zero-lifestyle-armor-pro-amoled-smartwatch',
    sku: 'MKZ-EL-1001',
    brand: 'Zero Lifestyle',
    categoryId: 'cat-1',
    subcategoryId: 'sub-101',
    regularPrice: 10999,
    discountedPrice: 6499,
    stock: 18,
    description:
      'Experience ultra-crisp 1.96-inch Always-On AMOLED visuals with Bluetooth 5.3 single-chip calling, 100+ sports modes, IP68 water resistance, and 7-day battery backup.',
    images: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
    ],
    variations: { colors: ['Midnight Black', 'Titanium Silver'], sizes: [] },
    isFeatured: true,
    isNewArrival: true,
    isFlashSale: true,
    isAvailable: true,
    soldCount: 142,
    rating: 4.9,
    reviewCount: 48,
    createdAt: '2026-11-20T10:00:00Z'
  },
  {
    id: 'prod-2',
    name: 'Premium Embroidered 3-Piece Luxury Lawn Suit',
    slug: 'premium-embroidered-3-piece-luxury-lawn-suit',
    sku: 'MKZ-FA-2004',
    brand: 'Markaz Couture',
    categoryId: 'cat-2',
    subcategoryId: 'sub-201',
    regularPrice: 7500,
    discountedPrice: 5490,
    stock: 9,
    description:
      'Intricately embroidered front shirt on breathable Swiss lawn paired with a digital-printed chiffon dupatta and dyed cambric trouser.',
    images: [
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'
    ],
    variations: { colors: ['Royal Crimson', 'Emerald Green'], sizes: ['S', 'M', 'L', 'XL'] },
    isFeatured: true,
    isNewArrival: false,
    isFlashSale: true,
    isAvailable: true,
    soldCount: 96,
    rating: 4.8,
    reviewCount: 34,
    createdAt: '2026-11-18T12:00:00Z'
  },
  {
    id: 'prod-3',
    name: 'Vitamin C + Hyaluronic Acid Brightening Serum',
    slug: 'vitamin-c-hyaluronic-acid-brightening-serum',
    sku: 'MKZ-BS-3012',
    brand: 'Saeed Ghani',
    categoryId: 'cat-3',
    subcategoryId: 'sub-301',
    regularPrice: 2200,
    discountedPrice: 1350,
    stock: 42,
    description:
      'Dermatologist-formulated 15% pure L-Ascorbic Acid and Hyaluronic Acid serum that fades dark spots, boosts collagen, and deeply hydrates all skin types.',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80'
    ],
    variations: { colors: [], sizes: ['30ml', '50ml'] },
    isFeatured: true,
    isNewArrival: true,
    isFlashSale: true,
    isAvailable: true,
    soldCount: 215,
    rating: 4.9,
    reviewCount: 79,
    createdAt: '2026-11-25T09:30:00Z'
  },
  {
    id: 'prod-4',
    name: 'Audionic Airbud 550 ENC Wireless Earbuds',
    slug: 'audionic-airbud-550-enc-wireless-earbuds',
    sku: 'MKZ-EL-1019',
    brand: 'Audionic',
    categoryId: 'cat-1',
    subcategoryId: 'sub-102',
    regularPrice: 5500,
    discountedPrice: 3699,
    stock: 27,
    description:
      'Quad-mic Environmental Noise Cancellation (ENC), 13mm titanium bass drivers, 45ms low-latency gaming mode, and 35-hour total playtime.',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80'
    ],
    variations: { colors: ['Matte Black', 'Pearl White'], sizes: [] },
    isFeatured: true,
    isNewArrival: true,
    isFlashSale: true,
    isAvailable: true,
    soldCount: 184,
    rating: 4.7,
    reviewCount: 62,
    createdAt: '2026-11-28T14:00:00Z'
  },
  {
    id: 'prod-5',
    name: 'Zoraan Noir Intense Eau De Parfum 100ml',
    slug: 'zoraan-noir-intense-eau-de-parfum',
    sku: 'MKZ-BS-3044',
    brand: 'Markaz Signature',
    categoryId: 'cat-3',
    subcategoryId: 'sub-302',
    regularPrice: 4800,
    discountedPrice: 3299,
    stock: 14,
    description:
      'A bold, long-lasting oriental woody fragrance blending bergamot, smoked oud, ambergris, and warm vanilla notes.',
    images: [
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80'
    ],
    variations: { colors: [], sizes: ['100ml'] },
    isFeatured: true,
    isNewArrival: true,
    isFlashSale: false,
    isAvailable: true,
    soldCount: 88,
    rating: 4.9,
    reviewCount: 29,
    createdAt: '2026-12-01T11:00:00Z'
  },
  {
    id: 'prod-6',
    name: 'Nordic Warm-Glow Touch Bedside Table Lamp',
    slug: 'nordic-warm-glow-touch-bedside-table-lamp',
    sku: 'MKZ-HL-4008',
    brand: 'AuraHome',
    categoryId: 'cat-4',
    subcategoryId: 'sub-401',
    regularPrice: 4200,
    discountedPrice: 2850,
    stock: 7,
    description:
      'Minimalist brushed metal and frosted acrylic rechargeable LED lamp with 3 color temperatures and stepless touch dimming.',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80'
    ],
    variations: { colors: ['Champagne Gold', 'Obsidian Black'], sizes: [] },
    isFeatured: false,
    isNewArrival: true,
    isFlashSale: false,
    isAvailable: true,
    soldCount: 64,
    rating: 4.8,
    reviewCount: 19,
    createdAt: '2026-11-29T16:15:00Z'
  },
  {
    id: 'prod-7',
    name: 'Men Heavyweight Supima Cotton Crewneck T-Shirt',
    slug: 'men-heavyweight-supima-cotton-crewneck-tshirt',
    sku: 'MKZ-FA-2088',
    brand: 'Markaz Basics',
    categoryId: 'cat-2',
    subcategoryId: 'sub-202',
    regularPrice: 2600,
    discountedPrice: 1800,
    stock: 35,
    description:
      '240 GSM combed Supima cotton t-shirt with pre-shrunk relaxed tailoring and double-stitched ribbed collar.',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80'
    ],
    variations: { colors: ['Navy Blue', 'Charcoal', 'Off-White'], sizes: ['S', 'M', 'L', 'XL'] },
    isFeatured: true,
    isNewArrival: false,
    isFlashSale: false,
    isAvailable: true,
    soldCount: 163,
    rating: 4.7,
    reviewCount: 41,
    createdAt: '2026-11-12T08:00:00Z'
  },
  {
    id: 'prod-8',
    name: 'HydroSteel 1000ml Double-Wall Insulated Flask',
    slug: 'hydrosteel-1000ml-double-wall-insulated-flask',
    sku: 'MKZ-SP-5011',
    brand: 'FitPulse',
    categoryId: 'cat-5',
    subcategoryId: 'sub-502',
    regularPrice: 3200,
    discountedPrice: 2190,
    stock: 22,
    description:
      'Food-grade 304 stainless steel vacuum flask keeping beverages icy cold for 24 hours or piping hot for 12 hours.',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80'
    ],
    variations: { colors: ['Matte Teal', 'Graphite'], sizes: ['1000ml'] },
    isFeatured: false,
    isNewArrival: true,
    isFlashSale: false,
    isAvailable: true,
    soldCount: 77,
    rating: 4.8,
    reviewCount: 22,
    createdAt: '2026-11-30T15:00:00Z'
  }
];

const INITIAL_BANNERS = [
  {
    id: 'ban-1',
    title: 'Mega 12.12 Official Store Sale — Up to 45% OFF',
    subtitle: '100% Direct Store Inventory • Nationwide Cash on Delivery • Same-Day Warehouse Dispatch',
    badge: 'OFFICIAL FLAGSHIP SALE',
    ctaText: 'Shop Flash Deals',
    targetCategory: 'all',
    bgGradient: 'from-[#1A1A2E] via-[#2B1E38] to-[#F85606]',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1000&q=80',
    active: true
  },
  {
    id: 'ban-2',
    title: 'Next-Gen Smartwatches & ENC Audio',
    subtitle: 'Official Brand Warranty with 7-Day Hassle-Free Replacement Guarantee.',
    badge: 'ELECTRONICS FEST',
    ctaText: 'Explore Electronics',
    targetCategory: 'cat-1',
    bgGradient: 'from-[#0F172A] via-[#1E293B] to-[#0284C7]',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1000&q=80',
    active: true
  }
];

const INITIAL_USERS = [
  {
    id: 'admin-1',
    name: 'Store Owner (Admin)',
    email: 'admin@markazmart.pk',
    phone: '0300-0000001',
    city: 'Lahore',
    role: 'admin'
  },
  {
    id: 'cust-1',
    name: 'Ayesha Khan',
    email: 'ayesha@example.com',
    phone: '0321-4567890',
    city: 'Lahore',
    role: 'customer'
  },
  {
    id: 'cust-2',
    name: 'Bilal Ahmed',
    email: 'bilal@example.com',
    phone: '0333-9876543',
    city: 'Islamabad',
    role: 'customer'
  }
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-89421',
    userId: 'cust-1',
    customerName: 'Ayesha Khan',
    phone: '0321-4567890',
    email: 'ayesha@example.com',
    city: 'Lahore',
    address: 'House 42-B, Block Y, DHA Phase 3, Lahore',
    notes: 'Call upon arrival at the main gate.',
    paymentMethod: 'COD',
    status: 'Delivered',
    items: [
      {
        productId: 'prod-2',
        name: 'Premium Embroidered 3-Piece Luxury Lawn Suit',
        image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=400&q=80',
        variation: 'Royal Crimson / M',
        price: 5490,
        quantity: 1
      },
      {
        productId: 'prod-3',
        name: 'Vitamin C + Hyaluronic Acid Brightening Serum',
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80',
        variation: '30ml',
        price: 1350,
        quantity: 2
      }
    ],
    subtotal: 8190,
    deliveryFee: 0,
    grandTotal: 8190,
    createdAt: '2026-11-28T14:20:00Z'
  },
  {
    id: 'ORD-89422',
    userId: 'cust-2',
    customerName: 'Bilal Ahmed',
    phone: '0333-9876543',
    email: 'bilal@example.com',
    city: 'Islamabad',
    address: 'Flat 14, Street 9, F-10/2, Islamabad',
    notes: '',
    paymentMethod: 'Online Payment',
    status: 'Shipped',
    items: [
      {
        productId: 'prod-1',
        name: 'Zero Lifestyle Armor Pro AMOLED Smartwatch',
        image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80',
        variation: 'Midnight Black',
        price: 6499,
        quantity: 1
      }
    ],
    subtotal: 6499,
    deliveryFee: 0,
    grandTotal: 6499,
    createdAt: '2026-12-02T11:05:00Z'
  },
  {
    id: 'ORD-89423',
    userId: 'cust-1',
    customerName: 'Usman Tariq',
    phone: '0300-7788990',
    email: 'usman@example.com',
    city: 'Karachi',
    address: 'Plot 19-C, Khayaban-e-Ittehad, DHA Phase 6, Karachi',
    notes: 'Deliver after 5 PM.',
    paymentMethod: 'COD',
    status: 'Pending',
    items: [
      {
        productId: 'prod-4',
        name: 'Audionic Airbud 550 ENC Wireless Earbuds',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80',
        variation: 'Matte Black',
        price: 3699,
        quantity: 1
      }
    ],
    subtotal: 3699,
    deliveryFee: 200,
    grandTotal: 3899,
    createdAt: '2026-12-04T15:40:00Z'
  }
];

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    userName: 'Hamza Sheikh',
    rating: 5,
    comment: 'AMOLED display brightness is super sharp even in direct sunlight. Arrived in Lahore within 24 hours!',
    date: '2026-11-26'
  },
  {
    id: 'rev-2',
    productId: 'prod-3',
    userName: 'Sana Malik',
    rating: 5,
    comment: '100% original Saeed Ghani serum with sealed packaging. Visible glow in just 10 days.',
    date: '2026-11-29'
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    userName: 'Ayesha Khan',
    rating: 5,
    comment: 'Fabric quality and embroidery are identical to the photos. Very satisfied with direct store service.',
    date: '2026-12-01'
  }
];

const INITIAL_SETTINGS = {
  storeName: 'MarkazMart',
  announcementText: '🎉 FREE Nationwide Delivery on Orders Above Rs. 3,000 • 100% Authentic Direct Store Products!',
  deliveryFee: 200,
  freeShippingThreshold: 3000,
  flashSaleActive: true,
  onlinePaymentEnabled: true
};

// ============================================================================
// MAIN ROOT APPLICATION (SINGLE-VENDOR E-COMMERCE)
// ============================================================================

export default function App() {
  // Core Store State
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [banners, setBanners] = useState(INITIAL_BANNERS);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [settings, setSettings] = useState(INITIAL_SETTINGS);

  // Navigation & View Mode ('store' | 'admin')
  const [appMode, setAppMode] = useState('store');
  const [storePage, setStorePage] = useState('home'); // 'home' | 'catalog' | 'product-detail' | 'checkout' | 'account'
  const [adminTab, setAdminTab] = useState('overview'); // 'overview' | 'products' | 'categories' | 'orders' | 'customers' | 'website'

  // Active Selections & Filters
  const [selectedProductId, setSelectedProductId] = useState(INITIAL_PRODUCTS[0].id);
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  // Cart, Wishlist, Auth & Drawers
  const [currentUser, setCurrentUser] = useState(INITIAL_USERS[1]); // Logged-in demo shopper
  const [cart, setCart] = useState([
    {
      key: 'prod-1__Midnight Black',
      productId: 'prod-1',
      name: 'Zero Lifestyle Armor Pro AMOLED Smartwatch',
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=400&q=80',
      price: 6499,
      variation: 'Midnight Black',
      quantity: 1
    }
  ]);
  const [wishlist, setWishlist] = useState(['prod-2', 'prod-5']);
  const [cartOpen, setCartOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Load Montserrat Google Font cleanly
  useEffect(() => {
    const id = 'montserrat-font-link';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const notify = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Cart Actions with Live Stock Validation
  const addToCart = (product, quantity = 1, variation = '') => {
    if (!product.isAvailable || product.stock <= 0) {
      notify('Sorry, this item is currently out of stock.', 'error');
      return false;
    }
    const key = `${product.id}__${variation}`;
    const existing = cart.find((item) => item.key === key);
    const currentQty = existing ? existing.quantity : 0;

    if (currentQty + quantity > product.stock) {
      notify(`Only ${product.stock} units available in stock.`, 'error');
      return false;
    }

    if (existing) {
      setCart((prev) =>
        prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        )
      );
    } else {
      setCart((prev) => [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          image: product.images[0],
          price: product.discountedPrice,
          variation,
          quantity
        }
      ]);
    }
    notify(`Added "${product.name}" to your cart!`);
    return true;
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.key !== key) return item;
          const prod = products.find((p) => p.id === item.productId);
          const maxStock = prod ? prod.stock : 99;
          const nextQty = item.quantity + delta;
          if (nextQty > maxStock) {
            notify(`Maximum available stock is ${maxStock} units.`, 'error');
            return item;
          }
          return { ...item, quantity: nextQty };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      notify(exists ? 'Removed from wishlist.' : 'Saved to your wishlist!', 'info');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const openProductDetail = (productId) => {
    setSelectedProductId(productId);
    setStorePage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCategoryCatalog = (catId = 'all', subId = 'all') => {
    setSelectedCategoryId(catId);
    setSelectedSubcategoryId(subId);
    setStorePage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Place Order with Automatic Stock Deduction
  const handlePlaceOrder = (customerForm) => {
    if (cart.length === 0) return null;

    // Verify stock availability before confirming
    for (const item of cart) {
      const liveProd = products.find((p) => p.id === item.productId);
      if (!liveProd || liveProd.stock < item.quantity) {
        notify(`Insufficient stock for "${item.name}". Please adjust quantity.`, 'error');
        return null;
      }
    }

    const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const deliveryFee = subtotal >= settings.freeShippingThreshold ? 0 : settings.deliveryFee;
    const grandTotal = subtotal + deliveryFee;

    const newOrder = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      userId: currentUser ? currentUser.id : 'guest',
      customerName: customerForm.fullName,
      phone: customerForm.phone,
      email: customerForm.email || '',
      city: customerForm.city,
      address: customerForm.address,
      notes: customerForm.notes || '',
      paymentMethod: customerForm.paymentMethod,
      status: 'Pending',
      items: cart.map((i) => ({ ...i })),
      subtotal,
      deliveryFee,
      grandTotal,
      createdAt: new Date().toISOString()
    };

    // Deduct stock automatically
    setProducts((prev) =>
      prev.map((prod) => {
        const ordered = cart.filter((c) => c.productId === prod.id);
        if (ordered.length === 0) return prod;
        const totalOrdered = ordered.reduce((s, o) => s + o.quantity, 0);
        const nextStock = Math.max(0, prod.stock - totalOrdered);
        return {
          ...prod,
          stock: nextStock,
          soldCount: prod.soldCount + totalOrdered,
          isAvailable: nextStock > 0 ? prod.isAvailable : false
        };
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    notify(`Order ${newOrder.id} placed successfully!`);
    return newOrder;
  };

  const selectedProduct =
    products.find((p) => p.id === selectedProductId) || products[0];

  return (
    <div
      style={{ fontFamily: "'Montserrat', sans-serif" }}
      className="min-h-screen bg-[#F5F5F7] text-slate-900 flex flex-col"
    >
      {/* GLOBAL ROLE / MODE SWITCHER BAR (SINGLE-VENDOR OWNER CONTROL) */}
      <div className="bg-[#1A1A2E] text-white text-xs py-2 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F85606]/20 border border-[#F85606]/50 text-[#FF8C52] font-bold">
              <Store className="w-3.5 h-3.5" /> Single-Vendor Flagship Model
            </span>
            <span className="hidden md:inline text-slate-400">
              100% Store-Owned Inventory • Zero Third-Party Sellers
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400 hidden sm:inline">View Mode:</span>
            <button
              type="button"
              onClick={() => setAppMode('store')}
              className={`px-3 py-1 rounded-lg font-bold transition ${
                appMode === 'store'
                  ? 'bg-[#F85606] text-white'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              Customer Storefront
            </button>
            <button
              type="button"
              onClick={() => setAppMode('admin')}
              className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 transition ${
                appMode === 'admin'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white/10 text-slate-300 hover:bg-white/20'
              }`}
            >
              <Lock className="w-3 h-3" /> Owner Admin Panel
            </button>
          </div>
        </div>
      </div>

      {/* MAIN VIEW: CUSTOMER STOREFRONT OR OWNER ADMIN DASHBOARD */}
      {appMode === 'store' ? (
        <CustomerStorefront
          products={products}
          categories={categories}
          banners={banners}
          orders={orders}
          reviews={reviews}
          setReviews={setReviews}
          settings={settings}
          storePage={storePage}
          setStorePage={setStorePage}
          selectedProduct={selectedProduct}
          openProductDetail={openProductDetail}
          selectedCategoryId={selectedCategoryId}
          selectedSubcategoryId={selectedSubcategoryId}
          openCategoryCatalog={openCategoryCatalog}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          cart={cart}
          addToCart={addToCart}
          updateCartQty={updateCartQty}
          removeFromCart={removeFromCart}
          cartOpen={cartOpen}
          setCartOpen={setCartOpen}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          currentUser={currentUser}
          setAuthModalOpen={setAuthModalOpen}
          handlePlaceOrder={handlePlaceOrder}
          notify={notify}
        />
      ) : (
        <AdminDashboard
          products={products}
          setProducts={setProducts}
          categories={categories}
          setCategories={setCategories}
          orders={orders}
          setOrders={setOrders}
          users={users}
          banners={banners}
          setBanners={setBanners}
          settings={settings}
          setSettings={setSettings}
          adminTab={adminTab}
          setAdminTab={setAdminTab}
          notify={notify}
        />
      )}

      {/* CUSTOMER AUTHENTICATION MODAL (BUYER ONLY — NO SELLER REGISTRATION) */}
      {authModalOpen && (
        <AuthModal
          currentUser={currentUser}
          setCurrentUser={setCurrentUser}
          users={users}
          setUsers={setUsers}
          onClose={() => setAuthModalOpen(false)}
          notify={notify}
        />
      )}

      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-bounce">
          <div
            className={`px-4 py-3 rounded-2xl shadow-xl text-white text-xs sm:text-sm font-bold flex items-center gap-2.5 ${
              toast.type === 'error'
                ? 'bg-red-600'
                : toast.type === 'info'
                ? 'bg-[#1A1A2E]'
                : 'bg-emerald-600'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// CUSTOMER STOREFRONT SHELL (HEADER, SEARCH, CATEGORY NAV, FOOTER & CART)
// ============================================================================

function CustomerStorefront({
  products,
  categories,
  banners,
  orders,
  reviews,
  setReviews,
  settings,
  storePage,
  setStorePage,
  selectedProduct,
  openProductDetail,
  selectedCategoryId,
  selectedSubcategoryId,
  openCategoryCatalog,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  cart,
  addToCart,
  updateCartQty,
  removeFromCart,
  cartOpen,
  setCartOpen,
  wishlist,
  toggleWishlist,
  currentUser,
  setAuthModalOpen,
  handlePlaceOrder,
  notify
}) {
  const [liveDropdown, setLiveDropdown] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartSubtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const liveMatches = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [products, searchQuery]);

  return (
    <div className="flex-1 flex flex-col">
      {/* TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#F85606] text-white text-[11px] sm:text-xs font-bold py-2 px-4 text-center tracking-wide">
        {settings.announcementText}
      </div>

      {/* MAIN STICKY HEADER */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200/80 shadow-2xs">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            type="button"
            onClick={() => {
              setStorePage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 shrink-0 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F85606] to-[#ff7b39] text-white font-black text-xl flex items-center justify-center shadow-sm">
              M
            </div>
            <div>
              <div className="font-black text-lg sm:text-xl tracking-tight text-[#1A1A2E] leading-none">
                {settings.storeName}
              </div>
              <div className="text-[10px] font-bold text-[#F85606] uppercase tracking-widest mt-0.5">
                Official Store
              </div>
            </div>
          </button>

          {/* Desktop Live Search Bar */}
          <div className="hidden md:block flex-1 max-w-2xl relative">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setLiveDropdown(false);
                setStorePage('catalog');
              }}
              className="flex items-center bg-slate-100 rounded-xl border border-slate-200/80 focus-within:border-[#F85606] focus-within:bg-white transition overflow-hidden"
            >
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setLiveDropdown(true)}
                onBlur={() => setTimeout(() => setLiveDropdown(false), 180)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setLiveDropdown(true);
                }}
                placeholder="Search products, brands, or SKUs in MarkazMart..."
                className="flex-1 px-4 py-2.5 bg-transparent text-sm outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#F85606] hover:bg-[#e04800] text-white font-bold text-sm flex items-center gap-1.5 transition"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Instant Search Autocomplete Dropdown */}
            {liveDropdown && liveMatches.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden z-40">
                {liveMatches.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onMouseDown={() => openProductDetail(item.id)}
                    className="w-full p-3 hover:bg-orange-50/60 flex items-center gap-3 text-left border-b border-slate-100 last:border-0"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-11 h-11 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">{item.name}</div>
                      <div className="text-[11px] text-slate-400">{item.brand}</div>
                    </div>
                    <div className="text-xs font-black text-[#F85606]">
                      {formatPKR(item.discountedPrice)}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Header Actions: Track Order, Account, Wishlist, Cart */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setStorePage('account')}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#F85606] text-xs font-extrabold transition"
            >
              <Truck className="w-3.5 h-3.5" /> Track Order
            </button>

            <button
              type="button"
              onClick={() =>
                currentUser ? setStorePage('account') : setAuthModalOpen(true)
              }
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-slate-100 text-xs font-bold text-slate-700 transition"
            >
              <User className="w-4 h-4 text-[#F85606]" />
              <span className="hidden sm:inline">
                {currentUser ? currentUser.name.split(' ')[0] : 'Login / Register'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setStorePage('account')}
              className="relative p-2.5 rounded-xl hover:bg-slate-100 text-slate-700 transition"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#1A1A2E] text-white text-[10px] font-black flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#F85606] transition"
              title="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#F85606] text-white text-[10px] font-black flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* MARKAZ-STYLE HORIZONTAL CATEGORY STRIP (DESKTOP) */}
        <nav className="hidden md:block border-t border-slate-100 bg-white">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => openCategoryCatalog('all', 'all')}
              className={`py-2.5 px-2 text-xs xl:text-[13px] font-bold whitespace-nowrap border-b-2 transition ${
                storePage === 'catalog' && selectedCategoryId === 'all'
                  ? 'border-[#F85606] text-[#F85606]'
                  : 'border-transparent text-slate-700 hover:text-[#F85606]'
              }`}
            >
              All Products
            </button>

            {categories.map((cat, idx) => {
              const isSelected = storePage === 'catalog' && selectedCategoryId === cat.id;
              const alignRight = idx >= categories.length - 2;
              return (
                <div key={cat.id} className="relative group">
                  <button
                    type="button"
                    onClick={() => openCategoryCatalog(cat.id, 'all')}
                    className={`py-2.5 px-2 flex items-center gap-2 text-xs xl:text-[13px] font-bold whitespace-nowrap border-b-2 transition ${
                      isSelected
                        ? 'border-[#F85606] text-[#F85606]'
                        : 'border-transparent text-slate-700 hover:text-[#F85606]'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-orange-50 flex items-center justify-center text-xs transition">
                      {cat.icon}
                    </span>
                    <span>{cat.name}</span>
                  </button>

                  {cat.subcategories?.length > 0 && (
                    <div
                      className={`hidden group-hover:block absolute top-full ${
                        alignRight ? 'right-0' : 'left-0'
                      } w-56 bg-white rounded-2xl border border-slate-200/80 shadow-xl py-2 z-40`}
                    >
                      {cat.subcategories.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => openCategoryCatalog(cat.id, sub.id)}
                          className="w-full px-4 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-orange-50 hover:text-[#F85606] transition"
                        >
                          {sub.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        {/* MOBILE SEARCH BAR */}
        <div className="md:hidden px-5 pb-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStorePage('catalog');
            }}
            className="flex items-center bg-slate-100 rounded-xl border border-slate-200 overflow-hidden"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search MarkazMart..."
              className="flex-1 px-3.5 py-2 text-xs bg-transparent outline-none"
            />
            <button type="submit" className="px-3.5 py-2 bg-[#F85606] text-white">
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </header>

      {/* STORE PAGE ROUTER */}
      <main className="flex-1">
        {storePage === 'home' && (
          <HomePageView
            products={products}
            categories={categories}
            banners={banners}
            reviews={reviews}
            settings={settings}
            openProductDetail={openProductDetail}
            openCategoryCatalog={openCategoryCatalog}
            addToCart={addToCart}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            setStorePage={setStorePage}
          />
        )}

        {storePage === 'catalog' && (
          <CatalogView
            products={products}
            categories={categories}
            selectedCategoryId={selectedCategoryId}
            selectedSubcategoryId={selectedSubcategoryId}
            openCategoryCatalog={openCategoryCatalog}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
            openProductDetail={openProductDetail}
            addToCart={addToCart}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            setStorePage={setStorePage}
          />
        )}

        {storePage === 'product-detail' && (
          <ProductDetailPageView
            product={selectedProduct}
            products={products}
            categories={categories}
            reviews={reviews}
            setReviews={setReviews}
            currentUser={currentUser}
            addToCart={addToCart}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            openProductDetail={openProductDetail}
            openCategoryCatalog={openCategoryCatalog}
            setStorePage={setStorePage}
            notify={notify}
          />
        )}

        {storePage === 'checkout' && (
          <CheckoutView
            cart={cart}
            settings={settings}
            currentUser={currentUser}
            handlePlaceOrder={handlePlaceOrder}
            setStorePage={setStorePage}
          />
        )}

        {storePage === 'account' && (
          <CustomerAccountView
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
            setAuthModalOpen={setAuthModalOpen}
            orders={orders}
            products={products}
            categories={categories}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            openProductDetail={openProductDetail}
            addToCart={addToCart}
            setStorePage={setStorePage}
          />
        )}
      </main>

      {/* NEWSLETTER & COMPLETE STORE FOOTER */}
      <footer className="bg-[#1A1A2E] text-slate-300 mt-20">
        {/* Newsletter Banner */}
        <div className="border-b border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Subscribe for Exclusive Flash Deals & New Arrivals
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Get early access to official store discounts and seasonal drops.
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newsletterEmail.trim()) return;
                notify('Thank you for subscribing to MarkazMart updates!');
                setNewsletterEmail('');
              }}
              className="flex w-full max-w-md bg-white/10 rounded-2xl p-1.5 border border-white/15"
            >
              <input
                required
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 px-4 py-2.5 bg-transparent text-sm text-white placeholder-slate-400 outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#F85606] hover:bg-[#e04800] text-white text-xs sm:text-sm font-extrabold transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-xs">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F85606] text-white font-black text-lg flex items-center justify-center">
                M
              </div>
              <span className="font-black text-lg text-white">{settings.storeName}</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Your trusted single-vendor flagship online shopping destination. Every item is sourced, verified, and shipped directly from our central warehouse.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-black text-white uppercase tracking-wider">Customer Care</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <button onClick={() => setStorePage('account')} className="hover:text-[#F85606]">
                  Track Your Order
                </button>
              </li>
              <li>
                <button onClick={() => openCategoryCatalog('all', 'all')} className="hover:text-[#F85606]">
                  Browse All Products
                </button>
              </li>
              <li>7-Day Hassle-Free Return Policy</li>
              <li>100% Authentic Brand Warranty</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-black text-white uppercase tracking-wider">Shop Departments</h4>
            <ul className="space-y-2 text-slate-400">
              {categories.slice(0, 4).map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => openCategoryCatalog(c.id, 'all')}
                    className="hover:text-[#F85606]"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-black text-white uppercase tracking-wider">Direct Contact</h4>
            <p className="text-slate-400">Helpline: 042-111-627-529</p>
            <p className="text-slate-400">Email: support@markazmart.pk</p>
            <p className="text-slate-400">Fulfillment Hub: Main Boulevard, Gulberg III, Lahore</p>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 px-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {settings.storeName} Official Single-Vendor Store. All rights reserved.
        </div>
      </footer>

      {/* SLIDE-OVER SHOPPING CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
            <div className="p-5 bg-[#1A1A2E] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="w-5 h-5 text-[#F85606]" />
                <h3 className="font-black text-base">Your Shopping Cart ({cartCount})</h3>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                  <div className="font-bold text-slate-700">Your cart is empty</div>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      openCategoryCatalog('all', 'all');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#F85606] text-white text-xs font-extrabold"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-3.5 p-3.5 rounded-2xl border border-slate-100 bg-slate-50/70"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-xs text-slate-900 line-clamp-2">
                        {item.name}
                      </div>
                      {item.variation && (
                        <div className="text-[11px] text-slate-400 mt-0.5">{item.variation}</div>
                      )}
                      <div className="font-black text-xs text-[#F85606] mt-1">
                        {formatPKR(item.price)}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="inline-flex items-center border border-slate-200 rounded-lg bg-white">
                          <button
                            onClick={() => updateCartQty(item.key, -1)}
                            className="p-1.5 hover:bg-slate-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQty(item.key, 1)}
                            className="p-1.5 hover:bg-slate-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.key)}
                          className="text-slate-400 hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 font-semibold">Subtotal</span>
                  <span className="font-black text-lg text-[#1A1A2E]">{formatPKR(cartSubtotal)}</span>
                </div>
                <button
                  onClick={() => {
                    setCartOpen(false);
                    setStorePage('checkout');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#F85606] hover:bg-[#e04800] text-white font-extrabold text-sm shadow-md transition"
                >
                  Proceed to Checkout →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PRODUCT CARD (CATEGORY ON TOP, BOLD #F85606 PRODUCT NAME, ORDER NOW + HEART)
// ============================================================================

function ProductCard({
  product,
  categories = [],
  onOpenDetail,
  onOrderNow,
  isWishlisted,
  onToggleWishlist
}) {
  const categoryName =
    categories.find((c) => c.id === product.categoryId)?.name || product.brand || 'Official Store';
  const discountPct = calcDiscountPercent(product.regularPrice, product.discountedPrice);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/75 p-3.5 sm:p-4 flex flex-col justify-between transition-shadow duration-200 hover:shadow-md">
      <div>
        {/* Top Square Neutral Image Box */}
        <div
          onClick={() => onOpenDetail(product.id)}
          className="relative aspect-square rounded-xl bg-[#F7F6F0] overflow-hidden cursor-pointer flex items-center justify-center"
        >
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {discountPct > 0 && (
            <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-[#F85606] text-white text-[10px] font-extrabold">
              -{discountPct}%
            </span>
          )}
          {product.stock <= 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-xs font-extrabold uppercase">
              Out of Stock
            </div>
          )}
        </div>

        {/* Category Name on Top + Bold #F85606 Product Name Underneath */}
        <div
          onClick={() => onOpenDetail(product.id)}
          className="mt-3.5 cursor-pointer space-y-1"
        >
          <div className="text-xs font-medium text-slate-600 line-clamp-1">{categoryName}</div>
          <h3 className="text-sm sm:text-[15px] font-extrabold text-[#F85606] line-clamp-2 leading-snug">
            {product.name}
          </h3>
        </div>

        {/* Horizontal Strikethrough + Current Price Row */}
        <div className="mt-2.5 flex items-center gap-2.5 flex-wrap">
          {product.regularPrice > product.discountedPrice && (
            <span className="text-xs sm:text-sm text-slate-400 line-through font-medium">
              {formatPKR(product.regularPrice)}
            </span>
          )}
          <span className="text-sm sm:text-base font-black text-slate-900">
            {formatPKR(product.discountedPrice)}
          </span>
        </div>
      </div>

      {/* Bottom Action Bar: Order Now + Square Outlined Wishlist Button */}
      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          disabled={product.stock <= 0}
          onClick={() => onOrderNow(product)}
          className="flex-1 py-2.5 px-3 rounded-lg bg-[#F85606] hover:bg-[#e04800] disabled:bg-slate-300 text-white text-xs sm:text-sm font-bold transition text-center"
        >
          {product.stock > 0 ? 'Order Now' : 'Sold Out'}
        </button>
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label="Toggle Wishlist"
          className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition ${
            isWishlisted
              ? 'border-[#F85606] bg-orange-50 text-[#F85606]'
              : 'border-slate-300 text-[#F85606] hover:bg-orange-50'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-[#F85606]' : ''}`} />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// HOMEPAGE VIEW (HERO, FLASH SALE, CATEGORIES, TABS, FAQS & REVIEWS)
// ============================================================================

function HomePageView({
  products,
  categories,
  banners,
  reviews,
  settings,
  openProductDetail,
  openCategoryCatalog,
  addToCart,
  wishlist,
  toggleWishlist,
  setStorePage
}) {
  const activeBanners = banners.filter((b) => b.active);
  const [bannerIdx, setBannerIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('featured');
  const [secondsLeft, setSecondsLeft] = useState(14285);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 14400));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const interval = setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % activeBanners.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [activeBanners.length]);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const flashProducts = products.filter((p) => p.isFlashSale).slice(0, 4);
  const bestSelling = [...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 4);

  const tabProducts = useMemo(() => {
    if (activeTab === 'featured') return products.filter((p) => p.isFeatured).slice(0, 8);
    if (activeTab === 'trending')
      return [...products].sort((a, b) => b.rating - a.rating).slice(0, 8);
    return products.filter((p) => p.isNewArrival).slice(0, 8);
  }, [products, activeTab]);

  const handleDirectOrder = (prod) => {
    const defaultVar = [prod.variations?.colors?.[0], prod.variations?.sizes?.[0]]
      .filter(Boolean)
      .join(' / ');
    const ok = addToCart(prod, 1, defaultVar);
    if (ok) {
      setStorePage('checkout');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const currentBanner = activeBanners[bannerIdx % Math.max(activeBanners.length, 1)];

  const homeFaqs = [
    {
      q: 'Are all products on MarkazMart 100% original and store-owned?',
      a: 'Yes! MarkazMart operates on a strict single-vendor model. Every product is directly procured, quality-inspected, and shipped from our own central warehouse—zero third-party sellers.'
    },
    {
      q: 'How long does Cash on Delivery (COD) take across Pakistan?',
      a: 'Orders in Lahore, Karachi, and Islamabad are delivered within 1–2 working days. All other cities across Pakistan receive parcels within 2–4 working days.'
    },
    {
      q: 'What is your return and replacement policy?',
      a: 'We offer a 7-day hassle-free replacement or refund guarantee if you receive a damaged, defective, or incorrect item.'
    },
    {
      q: 'How can I track my order status?',
      a: 'Click "Track Order" in the top navigation bar at any time to view live fulfillment stages from Pending to Delivered.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-12 space-y-16 sm:space-y-20">
      {/* 1. FULL-WIDTH PROMOTIONAL HERO BANNER */}
      {currentBanner && (
        <section
          className={`relative rounded-3xl overflow-hidden bg-gradient-to-r ${currentBanner.bgGradient} text-white shadow-lg`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center p-7 sm:p-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-extrabold uppercase tracking-wider">
                {currentBanner.badge}
              </span>
              <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black leading-tight">
                {currentBanner.title}
              </h1>
              <p className="text-xs sm:text-base text-white/85 max-w-xl leading-relaxed">
                {currentBanner.subtitle}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => openCategoryCatalog(currentBanner.targetCategory || 'all', 'all')}
                  className="px-6 py-3.5 rounded-xl bg-white text-[#1A1A2E] hover:bg-orange-50 font-black text-xs sm:text-sm shadow-md transition"
                >
                  {currentBanner.ctaText} →
                </button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img
                src={currentBanner.image}
                alt={currentBanner.title}
                className="w-full h-56 sm:h-72 object-cover rounded-2xl shadow-xl border border-white/15"
              />
            </div>
          </div>
        </section>
      )}

      {/* 2. FLASH SALE SECTION (4 CARDS) */}
      {settings.flashSaleActive && flashProducts.length > 0 && (
        <section className="space-y-6">
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-[#F85606] font-black text-lg sm:text-xl">
                <Zap className="w-6 h-6 fill-[#F85606]" />
                <span>Flash Sale</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                <span>Ending in:</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F85606] text-white font-mono font-black">
                  {hrs}
                </span>
                <span>:</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F85606] text-white font-mono font-black">
                  {mins}
                </span>
                <span>:</span>
                <span className="px-2.5 py-1 rounded-lg bg-[#F85606] text-white font-mono font-black">
                  {secs}
                </span>
              </div>
            </div>

            <button
              onClick={() => openCategoryCatalog('all', 'all')}
              className="px-4 py-2 rounded-xl border border-[#F85606] text-[#F85606] hover:bg-[#F85606] hover:text-white text-xs font-extrabold transition"
            >
              SHOP ALL PRODUCTS
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {flashProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                categories={categories}
                onOpenDetail={openProductDetail}
                onOrderNow={handleDirectOrder}
                isWishlisted={wishlist.includes(prod.id)}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        </section>
      )}

      {/* 3. SHOP BY CATEGORY */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">Shop by Category</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Explore curated store departments
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => openCategoryCatalog(cat.id, 'all')}
              className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:shadow-md transition text-center space-y-3"
            >
              <div className="w-14 h-14 rounded-2xl bg-orange-50 text-3xl flex items-center justify-center mx-auto">
                {cat.icon}
              </div>
              <div className="font-extrabold text-xs sm:text-sm text-slate-900">{cat.name}</div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. FEATURED / TRENDING / NEW ARRIVALS TABS */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">Curated Collections</h2>
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-xl border border-slate-200/80">
            {[
              { id: 'featured', label: 'Featured' },
              { id: 'trending', label: 'Trending' },
              { id: 'new', label: 'New Arrivals' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-extrabold transition ${
                  activeTab === tab.id
                    ? 'bg-[#F85606] text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
          {tabProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              categories={categories}
              onOpenDetail={openProductDetail}
              onOrderNow={handleDirectOrder}
              isWishlisted={wishlist.includes(prod.id)}
              onToggleWishlist={toggleWishlist}
            />
          ))}
        </div>
      </section>

      {/* 5. BEST-SELLING ACROSS PAKISTAN */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
              Best-Selling Across Pakistan
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Most ordered items by our verified customers
            </p>
          </div>
          <button
            onClick={() => openCategoryCatalog('all', 'all')}
            className="text-xs font-extrabold text-[#F85606] hover:underline"
          >
            View All →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
          {bestSelling.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              categories={categories}
              onOpenDetail={openProductDetail}
              onOrderNow={handleDirectOrder}
              isWishlisted={wishlist.includes(prod.id)}
              onToggleWishlist={toggleWishlist}
            />
          ))}
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS (FAQS) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-[#1A1A2E] text-white p-7 sm:p-8 rounded-3xl space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#FF8C52] text-[11px] font-extrabold uppercase">
            <HelpCircle className="w-3.5 h-3.5" /> Store Help Desk
          </span>
          <h2 className="text-2xl font-black leading-snug">Frequently Asked Questions</h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Everything you need to know about our direct-to-consumer shipping, authenticity guarantees, and Cash on Delivery policies.
          </p>
          <div className="pt-2 text-xs text-slate-400">
            Need immediate help? Call <strong className="text-white">042-111-627-529</strong>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-3">
          {homeFaqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-slate-900"
                >
                  <span>{faq.q}</span>
                  <ChevronRight
                    className={`w-4 h-4 text-[#F85606] shrink-0 transition-transform ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. VERIFIED CUSTOMER REVIEWS */}
      <section className="space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">Verified Customer Reviews</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Real feedback from shoppers across Lahore, Karachi & Islamabad
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-6 rounded-2xl border border-slate-200/80 space-y-3"
            >
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: rev.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">"{rev.comment}"</p>
              <div className="pt-2 flex items-center justify-between text-xs">
                <span className="font-extrabold text-slate-900">{rev.userName}</span>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[10px]">
                  Verified Buyer
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// CATALOG VIEW (MARKAZ CATEGORY HEADER STACK + STICKY SIDEBAR + PRODUCT GRID)
// ============================================================================

function CatalogView({
  products,
  categories,
  selectedCategoryId,
  selectedSubcategoryId,
  openCategoryCatalog,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  openProductDetail,
  addToCart,
  wishlist,
  toggleWishlist,
  setStorePage
}) {
  const [expandedCats, setExpandedCats] = useState({ [selectedCategoryId]: true });

  useEffect(() => {
    if (selectedCategoryId && selectedCategoryId !== 'all') {
      setExpandedCats((prev) => ({ ...prev, [selectedCategoryId]: true }));
    }
  }, [selectedCategoryId]);

  const activeCategory = categories.find((c) => c.id === selectedCategoryId);
  const activeSubcategory = activeCategory?.subcategories?.find(
    (s) => s.id === selectedSubcategoryId
  );

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCategoryId !== 'all' && p.categoryId !== selectedCategoryId) return false;
        if (selectedSubcategoryId !== 'all' && p.subcategoryId !== selectedSubcategoryId)
          return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const match =
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q);
          if (!match) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.discountedPrice - b.discountedPrice;
        if (sortBy === 'price-desc') return b.discountedPrice - a.discountedPrice;
        if (sortBy === 'newest') return new Date(b.createdAt) - new Date(a.createdAt);
        return b.soldCount - a.soldCount;
      });
  }, [products, selectedCategoryId, selectedSubcategoryId, searchQuery, sortBy]);

  const handleDirectOrder = (prod) => {
    const defaultVar = [prod.variations?.colors?.[0], prod.variations?.sizes?.[0]]
      .filter(Boolean)
      .join(' / ');
    const ok = addToCart(prod, 1, defaultVar);
    if (ok) {
      setStorePage('checkout');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 space-y-8">
      {/* MARKAZ-STYLE CATEGORY HEADER STACK (CATEGORY NAME, META TITLE & META DESCRIPTION) */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/70 text-[#F85606] text-xs font-extrabold">
            <span>{activeCategory ? activeCategory.icon : '🛍️'}</span>
            <span>
              {activeCategory ? activeCategory.name : 'All Store Products'}
              {activeSubcategory ? ` — ${activeSubcategory.name}` : ''}
            </span>
          </div>
          <span className="text-xs font-bold text-slate-500">
            Showing {filteredProducts.length} Official Products
          </span>
        </div>

        <h1 className="text-xl sm:text-3xl font-black text-[#1A1A2E] tracking-tight">
          {activeSubcategory
            ? `Shop ${activeSubcategory.name} — ${activeCategory?.name}`
            : activeCategory?.metaTitle || 'Explore All Official MarkazMart Flagship Products'}
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
          {activeCategory?.metaDescription ||
            'Browse 100% authentic store-owned products across electronics, fashion, skincare, home living, and sports with Cash on Delivery across Pakistan.'}
        </p>
      </div>

      {/* BREADCRUMB & SORT BAR */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => setStorePage('home')} className="hover:text-[#F85606]">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-bold">
            {activeCategory ? activeCategory.name : 'Catalog'}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="text-xs font-bold text-slate-500">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 outline-none"
          >
            <option value="popular">Popularity</option>
            <option value="newest">Newest Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* SIDEBAR + PRODUCT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT STICKY CATEGORY & SUBCATEGORY SIDEBAR */}
        <aside className="lg:col-span-3 lg:sticky lg:top-28 bg-white rounded-2xl border border-slate-200/80 p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-5 rounded-full bg-[#F85606]" />
              <h2 className="font-black text-sm text-slate-950 uppercase tracking-wide">
                Categories
              </h2>
            </div>
            {(selectedCategoryId !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  openCategoryCatalog('all', 'all');
                }}
                className="text-xs font-bold text-[#F85606] hover:underline"
              >
                Reset
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            <button
              onClick={() => openCategoryCatalog('all', 'all')}
              className={`w-full px-3.5 py-2.5 rounded-xl text-left text-xs font-extrabold transition ${
                selectedCategoryId === 'all'
                  ? 'bg-[#F85606] text-white'
                  : 'text-slate-800 hover:bg-slate-100'
              }`}
            >
              All Store Departments
            </button>

            {categories.map((cat) => {
              const isCatActive = selectedCategoryId === cat.id;
              const isExpanded = !!expandedCats[cat.id];
              return (
                <div key={cat.id} className="space-y-1">
                  <div
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 transition ${
                      isCatActive ? 'bg-orange-50 text-[#F85606]' : 'hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => openCategoryCatalog(cat.id, 'all')}
                      className="flex items-center gap-2.5 text-left text-xs font-bold leading-snug flex-1"
                    >
                      <span className="text-base shrink-0">{cat.icon}</span>
                      <span>{cat.name}</span>
                    </button>
                    {cat.subcategories?.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCats((prev) => ({ ...prev, [cat.id]: !prev[cat.id] }))
                        }
                        className="p-1 text-slate-400 hover:text-slate-700"
                      >
                        <ChevronRight
                          className={`w-3.5 h-3.5 transition-transform ${
                            isExpanded ? 'rotate-90' : ''
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {isExpanded && cat.subcategories?.length > 0 && (
                    <div className="pl-7 pr-2 py-1 space-y-1 border-l-2 border-orange-100 ml-4">
                      {cat.subcategories.map((sub) => {
                        const isSubActive = selectedSubcategoryId === sub.id;
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            onClick={() => openCategoryCatalog(cat.id, sub.id)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition ${
                              isSubActive
                                ? 'font-extrabold text-[#F85606] bg-orange-50/70'
                                : 'font-semibold text-slate-600 hover:text-slate-950'
                            }`}
                          >
                            {sub.name}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* RIGHT PRODUCT GRID */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-14 text-center space-y-3">
              <Package className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="font-black text-lg text-slate-800">No products matched your filter</h3>
              <button
                onClick={() => {
                  setSearchQuery('');
                  openCategoryCatalog('all', 'all');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#F85606] text-white text-xs font-extrabold"
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-7">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  categories={categories}
                  onOpenDetail={openProductDetail}
                  onOrderNow={handleDirectOrder}
                  isWishlisted={wishlist.includes(prod.id)}
                  onToggleWishlist={toggleWishlist}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// DEDICATED PRODUCT DETAIL PAGE (GALLERY, VARIATIONS, ASSURANCE, TABS & FAQS)
// ============================================================================

function ProductDetailPageView({
  product,
  products,
  categories,
  reviews,
  setReviews,
  currentUser,
  addToCart,
  wishlist,
  toggleWishlist,
  openProductDetail,
  openCategoryCatalog,
  setStorePage,
  notify
}) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.variations?.colors?.[0] || '');
  const [selectedSize, setSelectedSize] = useState(product.variations?.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [detailTab, setDetailTab] = useState('specs'); // 'specs' | 'reviews' | 'faqs'
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedColor(product.variations?.colors?.[0] || '');
    setSelectedSize(product.variations?.sizes?.[0] || '');
    setQuantity(1);
  }, [product]);

  const category = categories.find((c) => c.id === product.categoryId);
  const subcategory = category?.subcategories?.find((s) => s.id === product.subcategoryId);
  const discountPct = calcDiscountPercent(product.regularPrice, product.discountedPrice);
  const savingsAmount = Math.max(0, product.regularPrice - product.discountedPrice);
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const relatedProducts = products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  const variationLabel = [selectedColor, selectedSize].filter(Boolean).join(' / ');

  const handleBuyNow = () => {
    const ok = addToCart(product, quantity, variationLabel);
    if (ok) {
      setStorePage('checkout');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    const created = {
      id: `rev-${Date.now()}`,
      productId: product.id,
      userName: currentUser ? currentUser.name : 'Verified Customer',
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toISOString().slice(0, 10)
    };
    setReviews((prev) => [created, ...prev]);
    setReviewComment('');
    notify('Thank you! Your review has been posted.');
  };

  const productFaqs = [
    {
      q: `Is this ${product.brand} product 100% authentic?`,
      a: `Yes. Every ${product.name} is sourced directly from official ${product.brand} distribution and inspected by our single-vendor warehouse team prior to dispatch.`
    },
    {
      q: 'Can I pay via Cash on Delivery (COD)?',
      a: 'Yes, Cash on Delivery is available nationwide across Pakistan. You only pay the rider in cash when your parcel arrives.'
    },
    {
      q: 'What if the size or item does not match my expectations?',
      a: 'We provide a 7-day easy exchange and return policy from the date of delivery.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 space-y-12">
      {/* BREADCRUMBS & BACK BUTTON */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
          <button onClick={() => setStorePage('home')} className="hover:text-[#F85606]">
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          {category && (
            <>
              <button
                onClick={() => openCategoryCatalog(category.id, 'all')}
                className="hover:text-[#F85606]"
              >
                {category.name}
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
            </>
          )}
          <span className="text-slate-900 font-bold truncate max-w-xs">{product.name}</span>
        </div>

        <button
          onClick={() => openCategoryCatalog('all', 'all')}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F85606] hover:underline"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Products
        </button>
      </div>

      {/* TOP 2-COLUMN MODERN PRODUCT SHOWCASE */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT GALLERY (5 COLS) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-square rounded-2xl bg-[#F7F6F0] border border-slate-100 overflow-hidden flex items-center justify-center">
              <img
                src={product.images[activeImgIdx] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {discountPct > 0 && (
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#F85606] to-[#ff742e] text-white text-xs font-extrabold whitespace-nowrap shadow-sm">
                  -{discountPct}% OFF
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex items-center gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImgIdx(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition ${
                      activeImgIdx === i ? 'border-[#F85606]' : 'border-slate-200 opacity-70'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT PURCHASE & VARIATIONS PANEL (7 COLS) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-extrabold inline-flex items-center gap-1 whitespace-nowrap">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {product.rating}
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-bold whitespace-nowrap">
                  ({productReviews.length} Verified Reviews)
                </span>
                <span className="px-3 py-1 rounded-full bg-orange-50 text-[#F85606] font-extrabold whitespace-nowrap">
                  Brand: {product.brand}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A2E] leading-tight">
                {product.name}
              </h1>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* ELEVATED PRICING CARD */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-orange-50/80 to-slate-50 border border-orange-100 space-y-1.5">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-black text-[#F85606]">
                  {formatPKR(product.discountedPrice)}
                </span>
                {product.regularPrice > product.discountedPrice && (
                  <span className="text-sm sm:text-base text-slate-400 line-through font-semibold">
                    {formatPKR(product.regularPrice)}
                  </span>
                )}
                {savingsAmount > 0 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold whitespace-nowrap">
                    Save {formatPKR(savingsAmount)}
                  </span>
                )}
              </div>
              <div className="text-[11px] font-semibold text-slate-500">
                Inclusive of all taxes • Direct single-vendor warehouse fulfillment
              </div>
            </div>

            {/* VARIATIONS (COLORS & SIZES) */}
            {product.variations?.colors?.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Color: <span className="text-slate-900">{selectedColor}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.variations.colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedColor(c)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${
                        selectedColor === c
                          ? 'border-[#F85606] bg-orange-50 text-[#F85606]'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {selectedColor === c && <Check className="w-3.5 h-3.5" />}
                      <span>{c}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.variations?.sizes?.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Size / Variant: <span className="text-slate-900">{selectedSize}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.variations.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                        selectedSize === sz
                          ? 'border-[#F85606] bg-orange-50 text-[#F85606]'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* QUANTITY & STOCK AVAILABILITY */}
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <div className="inline-flex items-center border border-slate-200 rounded-xl bg-slate-50">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-3 hover:bg-slate-200/70 rounded-l-xl"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 text-sm font-black">{quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))
                  }
                  className="p-3 hover:bg-slate-200/70 rounded-r-xl"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <span
                className={`text-xs font-extrabold px-3 py-1.5 rounded-full ${
                  product.stock > 0
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-red-50 text-red-700'
                }`}
              >
                {product.stock > 0 ? `${product.stock} Units Ready to Ship` : 'Currently Out of Stock'}
              </span>
            </div>

            {/* PRIMARY ACTION BUTTONS: BUY NOW + ADD TO CART + WISHLIST */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={handleBuyNow}
                className="flex-1 min-w-[160px] py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#F85606] to-[#ff6b22] hover:from-[#e04800] hover:to-[#F85606] disabled:bg-slate-300 text-white font-extrabold text-sm shadow-md transition"
              >
                Buy Now
              </button>
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => addToCart(product, quantity, variationLabel)}
                className="flex-1 min-w-[160px] py-3.5 px-6 rounded-xl bg-[#1A1A2E] hover:bg-slate-800 disabled:bg-slate-300 text-white font-extrabold text-sm transition"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="p-3.5 rounded-xl border border-slate-200 hover:bg-orange-50 text-[#F85606] transition"
                title="Save to Wishlist"
              >
                <Heart
                  className={`w-5 h-5 ${
                    wishlist.includes(product.id) ? 'fill-[#F85606]' : ''
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* HORIZONTAL DELIVERY OPTIONS & WARRANTY ASSURANCE STRIP (BELOW GALLERY) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Delivery Options
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#F85606] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-slate-900">Nationwide Express</div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  2–4 Business Days across Pakistan
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Banknote className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-slate-900">Cash on Delivery</div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Pay securely at your doorstep
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Return & Official Warranty
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-slate-900">7-Day Easy Returns</div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Change of mind or defect replacement
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-slate-900">100% Authentic Direct</div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Guaranteed original store stock
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEGMENTED TABS: DESCRIPTION & SPECS / CUSTOMER REVIEWS / FAQS */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-2xl w-fit">
          <button
            type="button"
            onClick={() => setDetailTab('specs')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
              detailTab === 'specs'
                ? 'bg-white text-[#1A1A2E] shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Description & Specifications
          </button>
          <button
            type="button"
            onClick={() => setDetailTab('reviews')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
              detailTab === 'reviews'
                ? 'bg-white text-[#1A1A2E] shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Customer Reviews ({productReviews.length})
          </button>
          <button
            type="button"
            onClick={() => setDetailTab('faqs')}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition ${
              detailTab === 'faqs'
                ? 'bg-white text-[#1A1A2E] shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            FAQs ({productFaqs.length})
          </button>
        </div>

        {detailTab === 'specs' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-black text-base text-[#1A1A2E]">Product Overview</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {product.description}
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold">
                  ✓ 100% Original
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-bold">
                  ✓ Quality Checked
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-orange-50 text-[#F85606] text-xs font-bold">
                  ✓ Secure Packaging
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 overflow-hidden">
              <div className="bg-slate-50 px-4 py-3 text-xs font-black uppercase tracking-wider text-slate-700 border-b border-slate-200/80">
                Key Specifications
              </div>
              <div className="divide-y divide-slate-100 text-xs">
                <div className="px-4 py-3 flex justify-between">
                  <span className="text-slate-500">Official Brand</span>
                  <span className="font-bold text-slate-900">{product.brand}</span>
                </div>
                <div className="px-4 py-3 flex justify-between">
                  <span className="text-slate-500">SKU Code</span>
                  <span className="font-mono font-bold text-slate-900">{product.sku}</span>
                </div>
                <div className="px-4 py-3 flex justify-between">
                  <span className="text-slate-500">Department</span>
                  <span className="font-bold text-slate-900">
                    {category?.name} {subcategory ? `(${subcategory.name})` : ''}
                  </span>
                </div>
                <div className="px-4 py-3 flex justify-between bg-emerald-50/40">
                  <span className="text-slate-500">Fulfillment</span>
                  <span className="font-extrabold text-emerald-700">Direct Store Warehouse</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {detailTab === 'reviews' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              {productReviews.length === 0 ? (
                <p className="text-xs sm:text-sm text-slate-500">
                  No written reviews yet. Be the first verified shopper to review this product!
                </p>
              ) : (
                productReviews.map((r) => (
                  <div
                    key={r.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-xs text-slate-900">{r.userName}</span>
                      <span className="text-[11px] text-slate-400">{r.date}</span>
                    </div>
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: r.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-600">{r.comment}</p>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleReviewSubmit}
              className="lg:col-span-5 p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3"
            >
              <h4 className="font-black text-sm text-[#1A1A2E]">Write a Customer Review</h4>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setReviewRating(num)}
                    className="p-1"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        num <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <textarea
                required
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share your experience with quality, packaging, and delivery..."
                className="w-full p-3 rounded-xl border border-slate-200 bg-white text-xs outline-none focus:border-[#F85606]"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#F85606] text-white text-xs font-extrabold"
              >
                Submit Verified Review
              </button>
            </form>
          </div>
        )}

        {detailTab === 'faqs' && (
          <div className="space-y-3 max-w-3xl">
            {productFaqs.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/80 overflow-hidden bg-slate-50/50"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-slate-900"
                >
                  <span>{item.q}</span>
                  <ChevronRight
                    className={`w-4 h-4 text-[#F85606] transition-transform ${
                      openFaq === idx ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-4 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2.5">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-xl font-black text-[#1A1A2E]">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                categories={categories}
                onOpenDetail={openProductDetail}
                onOrderNow={(p) => {
                  const ok = addToCart(p, 1, '');
                  if (ok) setStorePage('checkout');
                }}
                isWishlisted={wishlist.includes(rel.id)}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ============================================================================
// COMPLETE CHECKOUT SYSTEM (COD & ONLINE PAYMENT + LIVE ORDER SUMMARY)
// ============================================================================

function CheckoutView({ cart, settings, currentUser, handlePlaceOrder, setStorePage }) {
  const [form, setForm] = useState({
    fullName: currentUser?.name || '',
    phone: currentUser?.phone || '',
    email: currentUser?.email || '',
    city: currentUser?.city || 'Lahore',
    address: '',
    notes: '',
    paymentMethod: 'COD'
  });
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const deliveryFee =
    subtotal === 0 || subtotal >= settings.freeShippingThreshold ? 0 : settings.deliveryFee;
  const grandTotal = subtotal + deliveryFee;

  const onSubmit = (e) => {
    e.preventDefault();
    const placed = handlePlaceOrder(form);
    if (placed) {
      setConfirmedOrder(placed);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-5 py-16 text-center">
        <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 shadow-sm space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A2E]">
            Order Placed Successfully!
          </h1>
          <p className="text-xs sm:text-sm text-slate-600">
            Your order <strong className="text-[#F85606]">{confirmedOrder.id}</strong> has been confirmed and stock has been reserved in our central warehouse.
          </p>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs space-y-1">
            <div>
              Delivering to: <strong>{confirmedOrder.customerName}</strong> ({confirmedOrder.city})
            </div>
            <div>
              Payment Method: <strong>{confirmedOrder.paymentMethod}</strong> • Total Payable:{' '}
              <strong className="text-[#F85606]">{formatPKR(confirmedOrder.grandTotal)}</strong>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => setStorePage('account')}
              className="px-6 py-3 rounded-xl bg-[#1A1A2E] text-white text-xs font-extrabold"
            >
              Track My Order
            </button>
            <button
              onClick={() => setStorePage('home')}
              className="px-6 py-3 rounded-xl bg-[#F85606] text-white text-xs font-extrabold"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A2E]">Secure Checkout</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Complete your delivery details below for fast nationwide dispatch
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 space-y-3">
          <p className="text-sm font-bold text-slate-700">Your shopping cart is currently empty.</p>
          <button
            onClick={() => setStorePage('home')}
            className="px-5 py-2.5 rounded-xl bg-[#F85606] text-white text-xs font-extrabold"
          >
            Return to Store
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT DELIVERY FORM (7 COLS) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-5">
            <h2 className="font-black text-base text-[#1A1A2E] border-b border-slate-100 pb-3">
              1. Delivery Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Full Name *</label>
                <input
                  required
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#F85606]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Phone Number *</label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="03XX-XXXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#F85606]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Email (Optional)</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#F85606]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">City *</label>
                <select
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white"
                >
                  <option>Lahore</option>
                  <option>Karachi</option>
                  <option>Islamabad</option>
                  <option>Rawalpindi</option>
                  <option>Faisalabad</option>
                  <option>Multan</option>
                  <option>Peshawar</option>
                  <option>Larkana</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Complete Shipping Address *
              </label>
              <textarea
                required
                rows={2}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="House / Flat #, Street, Sector / Block, Nearest Landmark..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:border-[#F85606]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Order Notes (Optional)
              </label>
              <input
                type="text"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Delivery instructions for rider..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm"
              />
            </div>

            {/* PAYMENT METHOD SELECTION */}
            <div className="pt-3 space-y-3">
              <h2 className="font-black text-base text-[#1A1A2E] border-b border-slate-100 pb-3">
                2. Payment Method
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, paymentMethod: 'COD' })}
                  className={`p-4 rounded-2xl border-2 text-left flex items-center gap-3 transition ${
                    form.paymentMethod === 'COD'
                      ? 'border-[#F85606] bg-orange-50/60'
                      : 'border-slate-200'
                  }`}
                >
                  <Banknote className="w-6 h-6 text-emerald-600 shrink-0" />
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm text-slate-900">
                      Cash on Delivery (COD)
                    </div>
                    <div className="text-[11px] text-slate-500">Pay cash upon parcel receipt</div>
                  </div>
                </button>

                {settings.onlinePaymentEnabled && (
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, paymentMethod: 'Online Payment' })}
                    className={`p-4 rounded-2xl border-2 text-left flex items-center gap-3 transition ${
                      form.paymentMethod === 'Online Payment'
                        ? 'border-[#F85606] bg-orange-50/60'
                        : 'border-slate-200'
                    }`}
                  >
                    <CreditCard className="w-6 h-6 text-indigo-600 shrink-0" />
                    <div>
                      <div className="font-extrabold text-xs sm:text-sm text-slate-900">
                        Online Payment / Card
                      </div>
                      <div className="text-[11px] text-slate-500">Instant digital checkout</div>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT ORDER SUMMARY (5 COLS) */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 space-y-5">
            <h2 className="font-black text-base text-[#1A1A2E] border-b border-slate-100 pb-3">
              Order Summary ({cart.length} Items)
            </h2>

            <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.key} className="py-3 flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-bold text-slate-900 truncate">{item.name}</div>
                    <div className="text-[11px] text-slate-400">
                      Qty: {item.quantity} {item.variation ? `• ${item.variation}` : ''}
                    </div>
                  </div>
                  <div className="text-xs font-black text-slate-900">
                    {formatPKR(item.price * item.quantity)}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-3 border-t border-slate-100 text-xs sm:text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-bold">{formatPKR(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery Charges</span>
                <span className="font-bold text-emerald-600">
                  {deliveryFee === 0 ? 'FREE' : formatPKR(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between text-base sm:text-lg font-black text-[#1A1A2E] pt-2 border-t border-slate-100">
                <span>Grand Total</span>
                <span className="text-[#F85606]">{formatPKR(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-[#F85606] hover:bg-[#e04800] text-white font-black text-sm shadow-md transition"
            >
              Confirm & Place Order ({formatPKR(grandTotal)})
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

// ============================================================================
// CUSTOMER ACCOUNT VIEW (ORDER HISTORY, LIVE TRACKING STEPPER & WISHLIST)
// ============================================================================

function CustomerAccountView({
  currentUser,
  setCurrentUser,
  setAuthModalOpen,
  orders,
  products,
  categories,
  wishlist,
  toggleWishlist,
  openProductDetail,
  addToCart,
  setStorePage
}) {
  const TRACK_STEPS = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered'];
  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 space-y-10">
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#1A1A2E]">
            {currentUser ? `Welcome, ${currentUser.name}` : 'My Account & Order Tracking'}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            {currentUser
              ? `${currentUser.email} • ${currentUser.city}`
              : 'Sign in to sync your saved orders and wishlist'}
          </p>
        </div>
        <div className="flex gap-2">
          {currentUser ? (
            <button
              onClick={() => setCurrentUser(null)}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              Sign Out
            </button>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#F85606] text-white text-xs font-extrabold"
            >
              Login / Register
            </button>
          )}
        </div>
      </div>

      {/* ORDER HISTORY & LIVE TRACKING STEPPER */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-black text-[#1A1A2E]">Order History & Live Tracking</h2>
        <div className="space-y-4">
          {orders.map((ord) => {
            const stepIndex = TRACK_STEPS.indexOf(ord.status);
            return (
              <div
                key={ord.id}
                className="bg-white rounded-2xl border border-slate-200/80 p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <span className="font-mono font-black text-sm text-[#F85606]">{ord.id}</span>
                    <span className="text-xs text-slate-400 ml-3">
                      {new Date(ord.createdAt).toLocaleDateString()} • {ord.paymentMethod}
                    </span>
                  </div>
                  <div className="font-black text-sm text-[#1A1A2E]">
                    Total: {formatPKR(ord.grandTotal)}
                  </div>
                </div>

                {/* 5-Step Progress Bar */}
                {ord.status === 'Cancelled' ? (
                  <div className="px-3 py-2 rounded-xl bg-red-50 text-red-700 text-xs font-bold">
                    Order Cancelled
                  </div>
                ) : (
                  <div className="grid grid-cols-5 gap-2 text-center">
                    {TRACK_STEPS.map((st, idx) => {
                      const done = idx <= stepIndex;
                      return (
                        <div key={st} className="space-y-1.5">
                          <div
                            className={`h-2 rounded-full ${
                              done ? 'bg-[#F85606]' : 'bg-slate-200'
                            }`}
                          />
                          <div
                            className={`text-[10px] sm:text-xs font-extrabold ${
                              done ? 'text-[#1A1A2E]' : 'text-slate-400'
                            }`}
                          >
                            {st}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SAVED WISHLIST */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-black text-[#1A1A2E]">
          Saved Wishlist ({wishlistedProducts.length})
        </h2>
        {wishlistedProducts.length === 0 ? (
          <p className="text-xs text-slate-500">No items saved in your wishlist yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {wishlistedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                categories={categories}
                onOpenDetail={openProductDetail}
                onOrderNow={(prod) => {
                  const ok = addToCart(prod, 1, '');
                  if (ok) setStorePage('checkout');
                }}
                isWishlisted={true}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// ============================================================================
// CUSTOMER AUTH MODAL (BUYER REGISTRATION & LOGIN ONLY)
// ============================================================================

function AuthModal({ setCurrentUser, users, setUsers, onClose, notify }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('ayesha@example.com');
  const [phone, setPhone] = useState('0321-4567890');
  const [city, setCity] = useState('Lahore');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      const created = {
        id: `cust-${Date.now()}`,
        name: name.trim() || 'New Customer',
        email: email.trim(),
        phone: phone.trim(),
        city,
        role: 'customer'
      };
      setUsers((prev) => [...prev, created]);
      setCurrentUser(created);
      notify(`Welcome to MarkazMart, ${created.name}!`);
      onClose();
    } else {
      const existing = users.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.role === 'customer'
      );
      if (existing) {
        setCurrentUser(existing);
        notify(`Welcome back, ${existing.name}!`);
        onClose();
      } else {
        const guestUser = {
          id: `cust-${Date.now()}`,
          name: email.split('@')[0],
          email: email.trim(),
          phone,
          city,
          role: 'customer'
        };
        setCurrentUser(guestUser);
        notify(`Signed in as ${guestUser.name}`);
        onClose();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl">
        <div className="p-5 bg-[#1A1A2E] text-white flex items-center justify-between">
          <h3 className="font-black text-base">
            {isRegister ? 'Create Customer Account' : 'Customer Login'}
          </h3>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs sm:text-sm">
          {isRegister && (
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Full Name *</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Email Address *</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>
          {isRegister && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#F85606] text-white font-extrabold"
          >
            {isRegister ? 'Register Customer Account' : 'Sign In'}
          </button>

          <div className="text-center text-xs text-slate-500">
            {isRegister ? 'Already have a buyer account?' : 'New to MarkazMart?'}{' '}
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="font-extrabold text-[#F85606] hover:underline"
            >
              {isRegister ? 'Sign In' : 'Create Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// OWNER ADMIN DASHBOARD SHELL (SINGLE-VENDOR CONTROL PANEL)
// ============================================================================

function AdminDashboard({
  products,
  setProducts,
  categories,
  setCategories,
  orders,
  setOrders,
  users,
  banners,
  setBanners,
  settings,
  setSettings,
  adminTab,
  setAdminTab,
  notify
}) {
  const navItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'products', label: 'Product Management', icon: Box },
    { id: 'categories', label: 'Categories & Subs', icon: Layers },
    { id: 'orders', label: 'Order Management', icon: ShoppingBag },
    { id: 'customers', label: 'Customer Directory', icon: Users },
    { id: 'website', label: 'Storefront & Banners', icon: Settings }
  ];

  return (
    <div className="flex-1 flex flex-col lg:flex-row">
      {/* Admin Left Sidebar */}
      <aside className="lg:w-64 bg-[#1A1A2E] text-white p-5 space-y-6 shrink-0">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-xl bg-[#F85606] font-black text-lg flex items-center justify-center">
            M
          </div>
          <div>
            <div className="font-black text-base leading-none">{settings.storeName}</div>
            <div className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-wider mt-1">
              Owner Admin Panel
            </div>
          </div>
        </div>

        <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = adminTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setAdminTab(item.id)}
                className={`px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-3 whitespace-nowrap transition ${
                  active
                    ? 'bg-[#F85606] text-white shadow-sm'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Admin Main Content Area */}
      <main className="flex-1 p-5 sm:p-8 max-w-7xl mx-auto w-full">
        {adminTab === 'overview' && (
          <AdminOverviewTab
            products={products}
            orders={orders}
            users={users}
            categories={categories}
            setAdminTab={setAdminTab}
          />
        )}
        {adminTab === 'products' && (
          <AdminProductsTab
            products={products}
            setProducts={setProducts}
            categories={categories}
            notify={notify}
          />
        )}
        {adminTab === 'categories' && (
          <AdminCategoriesTab
            categories={categories}
            setCategories={setCategories}
            products={products}
            notify={notify}
          />
        )}
        {adminTab === 'orders' && (
          <AdminOrdersTab
            orders={orders}
            setOrders={setOrders}
            setProducts={setProducts}
            notify={notify}
          />
        )}
        {adminTab === 'customers' && <AdminCustomersTab users={users} orders={orders} />}
        {adminTab === 'website' && (
          <AdminWebsiteTab
            banners={banners}
            setBanners={setBanners}
            settings={settings}
            setSettings={setSettings}
            notify={notify}
          />
        )}
      </main>
    </div>
  );
}

// ============================================================================
// ADMIN TAB 1: CLASSIC EXECUTIVE DASHBOARD OVERVIEW
// ============================================================================

function AdminOverviewTab({ products, orders, users, categories, setAdminTab }) {
  const activeOrders = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled'),
    [orders]
  );

  const totalRevenue = useMemo(
    () => activeOrders.reduce((sum, o) => sum + o.grandTotal, 0),
    [activeOrders]
  );

  const pendingOrdersCount = useMemo(
    () =>
      orders.filter((o) =>
        ['Pending', 'Confirmed', 'Processing'].includes(o.status)
      ).length,
    [orders]
  );

  const deliveredOrdersCount = useMemo(
    () => orders.filter((o) => o.status === 'Delivered').length,
    [orders]
  );

  const customersCount = useMemo(
    () => users.filter((u) => u.role === 'customer').length,
    [users]
  );

  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock <= 10).sort((a, b) => a.stock - b.stock),
    [products]
  );

  const topProducts = useMemo(
    () => [...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 4),
    [products]
  );

  const avgOrderValue =
    activeOrders.length > 0 ? Math.round(totalRevenue / activeOrders.length) : 0;

  // Revenue by Category Analytics
  const categoryBreakdown = useMemo(() => {
    const map = {};
    categories.forEach((c) => {
      map[c.id] = { id: c.id, name: c.name, icon: c.icon, revenue: 0, units: 0 };
    });

    activeOrders.forEach((ord) => {
      ord.items.forEach((item) => {
        const prod = products.find((p) => p.id === item.productId);
        if (prod && map[prod.categoryId]) {
          map[prod.categoryId].revenue += item.price * item.quantity;
          map[prod.categoryId].units += item.quantity;
        }
      });
    });

    const list = Object.values(map).sort((a, b) => b.revenue - a.revenue);
    const maxRev = Math.max(...list.map((x) => x.revenue), 1);
    return list.map((item) => ({
      ...item,
      pct: Math.round((item.revenue / maxRev) * 100)
    }));
  }, [activeOrders, products, categories]);

  return (
    <div className="space-y-8">
      {/* Classic Executive Command Banner */}
      <div className="bg-gradient-to-r from-[#1A1A2E] via-[#23233D] to-[#2E223C] text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FF8C52] text-[11px] font-extrabold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" /> Executive Store Command Center
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Store Performance & Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Real-time single-vendor revenue, central warehouse inventory levels, and customer order fulfillment metrics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setAdminTab('orders')}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-extrabold border border-white/15 transition flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 text-[#FF8C52]" /> Manage Orders ({pendingOrdersCount} Pending)
          </button>
          <button
            type="button"
            onClick={() => setAdminTab('products')}
            className="px-4 py-2.5 rounded-xl bg-[#F85606] hover:bg-[#e04800] text-white text-xs font-extrabold shadow-sm transition flex items-center gap-2"
          >
            <Plus className="w-4 h-4" /> Add New Product
          </button>
        </div>
      </div>

      {/* Classic 4-Card KPI Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Total Revenue
            </span>
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#F85606] flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#1A1A2E]">{formatPKR(totalRevenue)}</div>
          <div className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> Avg. Order: {formatPKR(avgOrderValue)}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Total Orders
            </span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#1A1A2E]">{orders.length}</div>
          <div className="text-xs font-semibold text-slate-500">
            <span className="text-emerald-600 font-bold">{deliveredOrdersCount} Delivered</span> •{' '}
            <span className="text-amber-600 font-bold">{pendingOrdersCount} Active</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Catalog Products
            </span>
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Box className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#1A1A2E]">{products.length} SKUs</div>
          <div className="text-xs font-semibold text-amber-600">
            {lowStockProducts.length} items running low on stock
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Registered Buyers
            </span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-[#1A1A2E]">{customersCount}</div>
          <div className="text-xs font-semibold text-slate-500">
            100% Verified Single-Vendor Shoppers
          </div>
        </div>
      </div>

      {/* Middle Analytics & Recent Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Category Revenue Analytics (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#F85606]" />
              <h2 className="font-black text-sm text-[#1A1A2E] uppercase tracking-wide">
                Revenue by Department
              </h2>
            </div>
          </div>

          <div className="space-y-4">
            {categoryBreakdown.map((cat) => (
              <div key={cat.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </span>
                  <span className="font-black text-[#1A1A2E]">{formatPKR(cat.revenue)}</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    style={{ width: `${Math.max(cat.pct, cat.revenue > 0 ? 8 : 0)}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-[#F85606] to-[#ff8447] transition-all duration-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Customer Orders Feed (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="font-black text-sm text-[#1A1A2E] uppercase tracking-wide">
              Recent Customer Orders
            </h2>
            <button
              type="button"
              onClick={() => setAdminTab('orders')}
              className="text-xs font-extrabold text-[#F85606] hover:underline"
            >
              Open Order Table →
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {orders.slice(0, 5).map((ord) => (
              <div
                key={ord.id}
                className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div>
                  <span className="font-mono font-black text-[#F85606]">{ord.id}</span>
                  <span className="font-bold text-slate-900 ml-2.5">{ord.customerName}</span>
                  <span className="text-slate-400 ml-1.5">({ord.city})</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-black text-slate-900">{formatPKR(ord.grandTotal)}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      ord.status === 'Delivered'
                        ? 'bg-emerald-50 text-emerald-700'
                        : ord.status === 'Cancelled'
                        ? 'bg-red-50 text-red-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {ord.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Top-Selling Products & Low-Stock Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Top-Selling Products (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
          <h2 className="font-black text-sm text-[#1A1A2E] uppercase tracking-wide border-b border-slate-100 pb-3">
            Top-Selling Flagship Products
          </h2>
          <div className="divide-y divide-slate-100">
            {topProducts.map((prod) => (
              <div key={prod.id} className="py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-11 h-11 rounded-xl object-cover border border-slate-100 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-xs sm:text-sm text-slate-900 truncate">
                      {prod.name}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {prod.brand} • {prod.soldCount} units sold
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-black text-xs sm:text-sm text-[#F85606]">
                    {formatPKR(prod.discountedPrice)}
                  </div>
                  <div className="text-[10px] font-semibold text-slate-400">
                    {prod.stock} in stock
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Inventory Alerts (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              <h2 className="font-black text-sm text-[#1A1A2E] uppercase tracking-wide">
                Low-Stock Inventory Alerts
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setAdminTab('products')}
              className="text-xs font-extrabold text-[#F85606] hover:underline"
            >
              Restock →
            </button>
          </div>

          {lowStockProducts.length === 0 ? (
            <p className="text-xs text-slate-500 py-4">
              All catalog products are well stocked!
            </p>
          ) : (
            <div className="space-y-2.5">
              {lowStockProducts.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-amber-50/70 border border-amber-200/70 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-slate-900 truncate">{item.name}</div>
                    <div className="text-[11px] text-slate-500">SKU: {item.sku}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 font-black shrink-0">
                    {item.stock} left
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// ADMIN TAB 2: FULL PRODUCT MANAGEMENT (CRUD + Variations + Images + Stock)
// ============================================================================

function AdminProductsTab({ products, setProducts, categories, notify }) {
  const [search, setSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState(null); // null | 'new' | productObj

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    notify('Product deleted from catalog.', 'info');
  };

  const handleSaveProduct = (prodData) => {
    if (prodData.id) {
      setProducts((prev) => prev.map((p) => (p.id === prodData.id ? prodData : p)));
      notify(`Updated "${prodData.name}" successfully!`);
    } else {
      const newProd = {
        ...prodData,
        id: `prod-${Date.now()}`,
        slug: prodData.slug || slugify(prodData.name),
        soldCount: 0,
        rating: 5.0,
        reviewCount: 0,
        createdAt: new Date().toISOString()
      };
      setProducts((prev) => [newProd, ...prev]);
      notify(`Added "${newProd.name}" to store!`);
    }
    setEditingProduct(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-[#1A1A2E]">Product Management</h1>
          <p className="text-sm text-slate-500">Add, edit, price, and control stock for your store inventory</p>
        </div>
        <button
          onClick={() => setEditingProduct('new')}
          className="px-4 py-2.5 rounded-xl bg-[#F85606] hover:bg-[#e04800] text-white font-bold text-sm flex items-center gap-2 shadow-sm"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/70 flex items-center gap-3">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products by name, SKU, or brand..."
          className="flex-1 text-sm outline-none"
        />
      </div>

      {/* Product Table */}
      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-xs overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase text-slate-500">
              <th className="p-4">Product</th>
              <th className="p-4">Category</th>
              <th className="p-4">Pricing</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Badges</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.map((p) => {
              const cat = categories.find((c) => c.id === p.categoryId);
              const disc = calcDiscountPercent(p.regularPrice, p.discountedPrice);
              return (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                      />
                      <div>
                        <div className="font-bold text-slate-800 line-clamp-1 max-w-xs">{p.name}</div>
                        <div className="text-xs text-slate-400">
                          {p.brand} • SKU: {p.sku}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-xs font-semibold text-slate-600">{cat?.name || 'Uncategorized'}</td>
                  <td className="p-4">
                    <div className="font-black text-[#F85606]">{formatPKR(p.discountedPrice)}</div>
                    {disc > 0 && (
                      <div className="text-xs text-slate-400 line-through">
                        {formatPKR(p.regularPrice)} (-{disc}%)
                      </div>
                    )}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        p.stock > 10
                          ? 'bg-emerald-50 text-emerald-700'
                          : p.stock > 0
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {p.stock} units
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {p.isFeatured && (
                        <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-700 text-[10px] font-bold">
                          Featured
                        </span>
                      )}
                      {p.isFlashSale && (
                        <span className="px-2 py-0.5 rounded bg-orange-100 text-[#F85606] text-[10px] font-bold">
                          Flash
                        </span>
                      )}
                      {p.isNewArrival && (
                        <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-700 text-[10px] font-bold">
                          New
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                    <button
                      onClick={() => setEditingProduct(p)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-600 transition"
                      title="Edit Product"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-600 transition"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Product Modal */}
      {editingProduct && (
        <ProductFormModal
          initialProduct={editingProduct === 'new' ? null : editingProduct}
          categories={categories}
          onClose={() => setEditingProduct(null)}
          onSave={handleSaveProduct}
        />
      )}
    </div>
  );
}

function ProductFormModal({ initialProduct, categories, onClose, onSave }) {
  const defaultCat = categories[0]?.id || 'cat-1';
  const [form, setForm] = useState({
    id: initialProduct?.id || '',
    name: initialProduct?.name || '',
    slug: initialProduct?.slug || '',
    sku: initialProduct?.sku || `MKZ-${Math.floor(1000 + Math.random() * 9000)}`,
    brand: initialProduct?.brand || '',
    categoryId: initialProduct?.categoryId || defaultCat,
    subcategoryId: initialProduct?.subcategoryId || '',
    regularPrice: initialProduct?.regularPrice || 5000,
    discountedPrice: initialProduct?.discountedPrice || 3999,
    stock: initialProduct?.stock ?? 20,
    description: initialProduct?.description || '',
    imagesText: initialProduct?.images?.join('\n') || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    colorsText: initialProduct?.variations?.colors?.join(', ') || 'Black, White',
    sizesText: initialProduct?.variations?.sizes?.join(', ') || '',
    isFeatured: initialProduct?.isFeatured ?? true,
    isNewArrival: initialProduct?.isNewArrival ?? true,
    isFlashSale: initialProduct?.isFlashSale ?? false,
    isAvailable: initialProduct?.isAvailable ?? true,
    soldCount: initialProduct?.soldCount || 0,
    rating: initialProduct?.rating || 5.0,
    reviewCount: initialProduct?.reviewCount || 0,
    createdAt: initialProduct?.createdAt || new Date().toISOString()
  });

  const activeCat = categories.find((c) => c.id === form.categoryId);
  const autoDiscount = calcDiscountPercent(Number(form.regularPrice), Number(form.discountedPrice));

  const handleSubmit = (e) => {
    e.preventDefault();
    const images = form.imagesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const colors = form.colorsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const sizes = form.sizesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onSave({
      ...form,
      slug: form.slug || slugify(form.name),
      regularPrice: Number(form.regularPrice),
      discountedPrice: Number(form.discountedPrice),
      stock: Number(form.stock),
      images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'],
      variations: { colors, sizes }
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-5 bg-[#1A1A2E] text-white flex items-center justify-between sticky top-0 z-10">
          <h2 className="font-black text-lg">
            {initialProduct ? 'Edit Product' : 'Add New Store Product'}
          </h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Product Name *</label>
              <input
                required
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value, slug: slugify(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#F85606]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">URL Slug</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Brand *</label>
              <input
                required
                type="text"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 outline-none focus:border-[#F85606]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">SKU Code *</label>
              <input
                required
                type="text"
                value={form.sku}
                onChange={(e) => setForm({ ...form, sku: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Stock Quantity *</label>
              <input
                required
                type="number"
                min={0}
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Category *</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value, subcategoryId: '' })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Subcategory</label>
              <select
                value={form.subcategoryId}
                onChange={(e) => setForm({ ...form, subcategoryId: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              >
                <option value="">-- Select Subcategory --</option>
                {activeCat?.subcategories?.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-orange-50/70 p-3.5 rounded-2xl border border-orange-100">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Regular Price (Rs.) *</label>
              <input
                required
                type="number"
                min={1}
                value={form.regularPrice}
                onChange={(e) => setForm({ ...form, regularPrice: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Sale / Discounted Price (Rs.) *</label>
              <input
                required
                type="number"
                min={1}
                value={form.discountedPrice}
                onChange={(e) => setForm({ ...form, discountedPrice: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white font-bold text-[#F85606]"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-xs font-bold text-slate-500">Auto Discount %</span>
              <span className="text-xl font-black text-emerald-600">{autoDiscount}% OFF</span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Product Description *
            </label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Product Image URLs (One URL per line for multi-image gallery)
            </label>
            <textarea
              rows={2}
              value={form.imagesText}
              onChange={(e) => setForm({ ...form, imagesText: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Colors (Comma-separated)
              </label>
              <input
                type="text"
                value={form.colorsText}
                onChange={(e) => setForm({ ...form, colorsText: e.target.value })}
                placeholder="Black, Silver, Blue"
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                Sizes / Variants (Comma-separated)
              </label>
              <input
                type="text"
                value={form.sizesText}
                onChange={(e) => setForm({ ...form, sizesText: e.target.value })}
                placeholder="S, M, L, XL"
                className="w-full px-3 py-2 rounded-xl border border-slate-200"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-5 pt-2 border-t border-slate-100">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                className="accent-[#F85606] w-4 h-4"
              />
              <span className="text-xs font-bold">Featured Product</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isNewArrival}
                onChange={(e) => setForm({ ...form, isNewArrival: e.target.checked })}
                className="accent-[#F85606] w-4 h-4"
              />
              <span className="text-xs font-bold">New Arrival</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isFlashSale}
                onChange={(e) => setForm({ ...form, isFlashSale: e.target.checked })}
                className="accent-[#F85606] w-4 h-4"
              />
              <span className="text-xs font-bold">Include in Flash Sale</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.isAvailable}
                onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })}
                className="accent-emerald-600 w-4 h-4"
              />
              <span className="text-xs font-bold text-emerald-700">Available for Purchase</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#F85606] hover:bg-[#e04800] text-white font-extrabold shadow-md"
            >
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// ADMIN TAB 3: CATEGORY & SUBCATEGORY MANAGEMENT
// ============================================================================

function AdminCategoriesTab({ categories, setCategories, products, notify }) {
  const [newCatName, setNewCatName] = useState('');
  const [newCatIcon, setNewCatIcon] = useState('🛍️');
  const [newCatMetaTitle, setNewCatMetaTitle] = useState('');
  const [newCatMetaDescription, setNewCatMetaDescription] = useState('');
  const [subInputs, setSubInputs] = useState({});

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const newCat = {
      id: `cat-${Date.now()}`,
      name: newCatName.trim(),
      slug: slugify(newCatName),
      icon: newCatIcon || '📦',
      metaTitle:
        newCatMetaTitle.trim() ||
        `Buy Original ${newCatName.trim()} Online at Best Prices`,
      metaDescription:
        newCatMetaDescription.trim() ||
        `Shop our official ${newCatName.trim()} collection with verified warehouse stock and Cash on Delivery across Pakistan.`,
      subcategories: []
    };
    setCategories((prev) => [...prev, newCat]);
    setNewCatName('');
    setNewCatMetaTitle('');
    setNewCatMetaDescription('');
    notify(`Category "${newCat.name}" added!`);
  };

  const handleDeleteCategory = (catId) => {
    setCategories((prev) => prev.filter((c) => c.id !== catId));
    notify('Category removed.', 'info');
  };

  const handleAddSubcategory = (catId) => {
    const subName = (subInputs[catId] || '').trim();
    if (!subName) return;
    setCategories((prev) =>
      prev.map((c) =>
        c.id === catId
          ? {
              ...c,
              subcategories: [...c.subcategories, { id: `sub-${Date.now()}`, name: subName }]
            }
          : c
      )
    );
    setSubInputs((prev) => ({ ...prev, [catId]: '' }));
    notify(`Subcategory "${subName}" added!`);
  };

  const handleDeleteSub = (catId, subId) => {
    setCategories((prev) =>
      prev.map((c) =>
        c.id === catId
          ? { ...c, subcategories: c.subcategories.filter((s) => s.id !== subId) }
          : c
      )
    );
    notify('Subcategory removed.', 'info');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#1A1A2E]">Categories & Subcategories</h1>
        <p className="text-sm text-slate-500">Organize your store navigation, SEO meta titles, and product hierarchy dynamically</p>
      </div>

      {/* Add Category Form */}
      <form
        onSubmit={handleAddCategory}
        className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-xs space-y-3"
      >
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-20">
            <label className="block text-xs font-bold text-slate-600 mb-1">Icon</label>
            <input
              type="text"
              value={newCatIcon}
              onChange={(e) => setNewCatIcon(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-center text-lg"
            />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-bold text-slate-600 mb-1">New Category Name *</label>
            <input
              required
              type="text"
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              placeholder="e.g. Books & Stationery"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#F85606]"
            />
          </div>
          <div className="flex-1 min-w-[220px]">
            <label className="block text-xs font-bold text-slate-600 mb-1">Meta Title (Banner Headline)</label>
            <input
              type="text"
              value={newCatMetaTitle}
              onChange={(e) => setNewCatMetaTitle(e.target.value)}
              placeholder="e.g. Buy Original Books & Stationery Online"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#F85606]"
            />
          </div>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex-1 min-w-[260px]">
            <label className="block text-xs font-bold text-slate-600 mb-1">Meta Description</label>
            <input
              type="text"
              value={newCatMetaDescription}
              onChange={(e) => setNewCatMetaDescription(e.target.value)}
              placeholder="Short SEO summary displayed in the category header banner..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-[#F85606]"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#F85606] hover:bg-[#e04800] text-white font-bold text-sm flex items-center gap-2 shrink-0"
          >
            <Plus className="w-4 h-4" /> Add Category
          </button>
        </div>
      </form>

      {/* Existing Categories & Subcategories List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {categories.map((cat) => {
          const prodCount = products.filter((p) => p.categoryId === cat.id).length;
          return (
            <div
              key={cat.id}
              className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-10 h-10 rounded-xl bg-orange-50 text-xl flex items-center justify-center">
                      {cat.icon}
                    </span>
                    <div>
                      <h3 className="font-black text-base text-[#1A1A2E]">{cat.name}</h3>
                      <p className="text-xs text-slate-400">
                        Slug: /{cat.slug} • {prodCount} Products
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition"
                    title="Delete Category"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {cat.metaTitle && (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                    <div className="font-bold text-slate-700">{cat.metaTitle}</div>
                    {cat.metaDescription && (
                      <p className="text-slate-500 line-clamp-2">{cat.metaDescription}</p>
                    )}
                  </div>
                )}

                {/* Subcategories Chips */}
                <div className="space-y-2">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    Subcategories ({cat.subcategories?.length || 0})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.subcategories?.map((sub) => (
                      <span
                        key={sub.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700"
                      >
                        {sub.name}
                        <button
                          type="button"
                          onClick={() => handleDeleteSub(cat.id, sub.id)}
                          className="text-slate-400 hover:text-red-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Add Subcategory Input */}
              <div className="pt-3 border-t border-slate-100 flex gap-2">
                <input
                  type="text"
                  value={subInputs[cat.id] || ''}
                  onChange={(e) =>
                    setSubInputs((prev) => ({ ...prev, [cat.id]: e.target.value }))
                  }
                  placeholder={`Add subcategory to ${cat.name}...`}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-[#F85606]"
                />
                <button
                  type="button"
                  onClick={() => handleAddSubcategory(cat.id)}
                  className="px-3.5 py-2 rounded-xl bg-[#1A1A2E] hover:bg-[#F85606] text-white text-xs font-bold transition"
                >
                  + Add Sub
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// ADMIN TAB 4: ORDER MANAGEMENT (Modern Data Table + Details Modal)
// ============================================================================

function AdminOrdersTab({ orders, setOrders, setProducts, notify }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [orderSearch, setOrderSearch] = useState('');
  const [selectedOrderModal, setSelectedOrderModal] = useState(null);
  const ORDER_STATUSES = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchesStatus = statusFilter === 'All' ? true : o.status === statusFilter;
      if (!matchesStatus) return false;
      if (!orderSearch.trim()) return true;
      const q = orderSearch.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.phone.toLowerCase().includes(q) ||
        o.city.toLowerCase().includes(q)
      );
    });
  }, [orders, statusFilter, orderSearch]);

  const statusCounts = useMemo(() => {
    const counts = { All: orders.length };
    ORDER_STATUSES.forEach((st) => {
      counts[st] = orders.filter((o) => o.status === st).length;
    });
    return counts;
  }, [orders]);

  const totalRevenue = useMemo(
    () => orders.filter((o) => o.status !== 'Cancelled').reduce((sum, o) => sum + o.grandTotal, 0),
    [orders]
  );

  const handleStatusChange = (order, nextStatus) => {
    const prevStatus = order.status;
    if (prevStatus === nextStatus) return;

    // Restore stock automatically if an active order is cancelled
    if (nextStatus === 'Cancelled' && prevStatus !== 'Cancelled') {
      setProducts((prevProducts) =>
        prevProducts.map((p) => {
          const orderedItem = order.items.find((i) => i.productId === p.id);
          if (!orderedItem) return p;
          const restoredStock = p.stock + orderedItem.quantity;
          return {
            ...p,
            stock: restoredStock,
            soldCount: Math.max(0, p.soldCount - orderedItem.quantity),
            isAvailable: restoredStock > 0 ? true : p.isAvailable
          };
        })
      );
      notify(`Order ${order.id} cancelled & inventory stock restored.`, 'info');
    } else {
      notify(`Order ${order.id} updated to "${nextStatus}".`, 'success');
    }

    setOrders((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: nextStatus } : o))
    );
    if (selectedOrderModal?.id === order.id) {
      setSelectedOrderModal((prev) => ({ ...prev, status: nextStatus }));
    }
  };

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-50 border-emerald-200 text-emerald-700';
      case 'Shipped':
        return 'bg-blue-50 border-blue-200 text-blue-700';
      case 'Processing':
      case 'Confirmed':
        return 'bg-purple-50 border-purple-200 text-purple-700';
      case 'Cancelled':
        return 'bg-red-50 border-red-200 text-red-700';
      default:
        return 'bg-amber-50 border-amber-200 text-amber-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Top Mini Metrics */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-black text-[#1A1A2E] tracking-tight">Order Management</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-[#F85606] text-xs font-extrabold">
              {orders.length} Total
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Monitor incoming orders, update fulfillment status, and inspect customer delivery invoices
          </p>
        </div>

        {/* Compact Summary Pills */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Active Revenue</div>
            <div className="text-sm font-black text-[#1A1A2E]">{formatPKR(totalRevenue)}</div>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Pending Dispatch</div>
            <div className="text-sm font-black text-amber-600">
              {(statusCounts.Pending || 0) + (statusCounts.Confirmed || 0) + (statusCounts.Processing || 0)} Orders
            </div>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Completed</div>
            <div className="text-sm font-black text-emerald-600">{statusCounts.Delivered || 0} Delivered</div>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Toolbar Card */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        {/* Status Filter Pills with Counts */}
        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...ORDER_STATUSES].map((st) => {
            const isActive = statusFilter === st;
            return (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#1A1A2E] text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                <span>{st}</span>
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                    isActive ? 'bg-[#F85606] text-white' : 'bg-slate-200/80 text-slate-700'
                  }`}
                >
                  {statusCounts[st] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Order Search */}
        <div className="relative w-full xl:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={orderSearch}
            onChange={(e) => setOrderSearch(e.target.value)}
            placeholder="Search Order ID, customer, city..."
            className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-xs font-medium outline-none focus:border-[#F85606] transition"
          />
          {orderSearch && (
            <button
              onClick={() => setOrderSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* MODERN ORDER DATA TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[920px]">
            <thead>
              <tr className="bg-slate-50/90 border-b border-slate-200/80 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-5">Order ID & Date</th>
                <th className="py-3.5 px-4">Customer & Location</th>
                <th className="py-3.5 px-4">Items Ordered</th>
                <th className="py-3.5 px-4">Payment</th>
                <th className="py-3.5 px-4">Grand Total</th>
                <th className="py-3.5 px-4">Fulfillment Status</th>
                <th className="py-3.5 px-5 text-right">Details</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 px-6 text-center">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <ShoppingBag className="w-10 h-10 text-slate-300" />
                      <div className="font-bold text-slate-700 text-sm">No matching orders found</div>
                      <p className="text-xs text-slate-400">
                        Try switching the status tab or clearing your search filter.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => {
                  const totalQty = order.items.reduce((sum, i) => sum + i.quantity, 0);
                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-orange-50/30 transition-colors group"
                    >
                      {/* Column 1: Order ID & Timestamp */}
                      <td className="py-4 px-5 align-middle whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedOrderModal(order)}
                          className="font-mono font-black text-sm text-[#F85606] hover:underline block"
                        >
                          {order.id}
                        </button>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {new Date(order.createdAt).toLocaleDateString('en-PK', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </div>
                      </td>

                      {/* Column 2: Customer Name, Phone & City */}
                      <td className="py-4 px-4 align-middle">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-[#1A1A2E] text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                            {order.customerName.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-slate-900 text-xs sm:text-[13px] truncate max-w-[160px]">
                              {order.customerName}
                            </div>
                            <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                              <span>{order.phone}</span>
                              <span>•</span>
                              <span className="font-semibold text-slate-700">{order.city}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Column 3: Ordered Products Preview */}
                      <td className="py-4 px-4 align-middle">
                        <div className="flex items-center gap-2.5">
                          <div className="flex -space-x-2 shrink-0">
                            {order.items.slice(0, 3).map((item, i) => (
                              <img
                                key={i}
                                src={item.image}
                                alt={item.name}
                                className="w-9 h-9 rounded-lg object-cover border-2 border-white shadow-2xs bg-slate-100"
                              />
                            ))}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-800 truncate max-w-[190px]">
                              {order.items[0]?.name}
                            </div>
                            <div className="text-[11px] text-slate-400">
                              {order.items.length > 1
                                ? `+${order.items.length - 1} more item(s) • `
                                : ''}
                              {totalQty} {totalQty === 1 ? 'unit' : 'units'}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Column 4: Payment Method Badge */}
                      <td className="py-4 px-4 align-middle whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                            order.paymentMethod === 'COD'
                              ? 'bg-slate-50 border-slate-200 text-slate-700'
                              : 'bg-indigo-50 border-indigo-200/80 text-indigo-700'
                          }`}
                        >
                          {order.paymentMethod === 'COD' ? (
                            <Banknote className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <CreditCard className="w-3.5 h-3.5 text-indigo-600" />
                          )}
                          <span>{order.paymentMethod}</span>
                        </span>
                      </td>

                      {/* Column 5: Grand Total */}
                      <td className="py-4 px-4 align-middle whitespace-nowrap">
                        <div className="font-black text-sm text-[#1A1A2E]">
                          {formatPKR(order.grandTotal)}
                        </div>
                        <div className="text-[10px] font-medium text-slate-400">
                          {order.deliveryFee === 0 ? 'Free Shipping' : `+${formatPKR(order.deliveryFee)} ship`}
                        </div>
                      </td>

                      {/* Column 6: Live Status Dropdown */}
                      <td className="py-4 px-4 align-middle whitespace-nowrap">
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order, e.target.value)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border outline-none cursor-pointer transition ${getStatusBadgeStyle(
                            order.status
                          )}`}
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Column 7: View Full Invoice / Details Action */}
                      <td className="py-4 px-5 align-middle text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedOrderModal(order)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#F85606] text-slate-700 hover:text-white text-xs font-bold transition"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ORDER DETAILS & INVOICE MODAL */}
      {selectedOrderModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100">
            <div className="p-5 sm:p-6 bg-[#1A1A2E] text-white flex items-center justify-between sticky top-0 z-10">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono font-black text-lg text-[#F85606]">
                    {selectedOrderModal.id}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${getStatusBadgeStyle(
                      selectedOrderModal.status
                    )}`}
                  >
                    {selectedOrderModal.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Placed on {new Date(selectedOrderModal.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedOrderModal(null)}
                className="p-2 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Customer & Shipping Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Customer Details
                  </div>
                  <div className="font-black text-sm text-slate-900">
                    {selectedOrderModal.customerName}
                  </div>
                  <div className="text-xs text-slate-600 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#F85606]" /> {selectedOrderModal.phone}
                  </div>
                  {selectedOrderModal.email && (
                    <div className="text-xs text-slate-600 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#F85606]" /> {selectedOrderModal.email}
                    </div>
                  )}
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-1.5">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Shipping Address ({selectedOrderModal.city})
                  </div>
                  <div className="text-xs font-semibold text-slate-800 leading-relaxed">
                    {selectedOrderModal.address}
                  </div>
                  {selectedOrderModal.notes && (
                    <div className="text-[11px] text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/60 mt-1">
                      Note: {selectedOrderModal.notes}
                    </div>
                  )}
                </div>
              </div>

              {/* Ordered Items List */}
              <div className="space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Order Items ({selectedOrderModal.items.length})
                </div>
                <div className="divide-y divide-slate-100 border border-slate-200/70 rounded-2xl overflow-hidden">
                  {selectedOrderModal.items.map((item, idx) => (
                    <div key={idx} className="p-3.5 flex items-center gap-3.5 bg-white">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl object-cover border border-slate-100 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm text-slate-900 truncate">{item.name}</div>
                        {item.variation && (
                          <div className="text-xs text-slate-400">{item.variation}</div>
                        )}
                        <div className="text-xs font-semibold text-slate-600 mt-0.5">
                          {formatPKR(item.price)} × {item.quantity}
                        </div>
                      </div>
                      <div className="font-black text-sm text-slate-950">
                        {formatPKR(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial Breakdown & Quick Status Updater */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    Update Order Status
                  </label>
                  <select
                    value={selectedOrderModal.status}
                    onChange={(e) => handleStatusChange(selectedOrderModal, e.target.value)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border outline-none ${getStatusBadgeStyle(
                      selectedOrderModal.status
                    )}`}
                  >
                    {ORDER_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="text-right space-y-1 text-xs">
                  <div className="text-slate-500">
                    Subtotal: <strong className="text-slate-800">{formatPKR(selectedOrderModal.subtotal)}</strong>
                  </div>
                  <div className="text-slate-500">
                    Delivery:{' '}
                    <strong className="text-slate-800">
                      {selectedOrderModal.deliveryFee === 0
                        ? 'FREE'
                        : formatPKR(selectedOrderModal.deliveryFee)}
                    </strong>
                  </div>
                  <div className="text-base font-black text-[#F85606] pt-1">
                    Grand Total: {formatPKR(selectedOrderModal.grandTotal)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// ADMIN TAB 5: CUSTOMER DIRECTORY
// ============================================================================

function AdminCustomersTab({ users, orders }) {
  const customers = users.filter((u) => u.role === 'customer');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#1A1A2E]">Registered Customers</h1>
        <p className="text-sm text-slate-500">
          Verified shoppers and lifetime order history (Single-vendor buyer accounts only)
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/70 shadow-xs overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase text-slate-500">
              <th className="p-4">Customer</th>
              <th className="p-4">Contact</th>
              <th className="p-4">City</th>
              <th className="p-4">Total Orders</th>
              <th className="p-4">Total Spent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {customers.map((cust) => {
              const custOrders = orders.filter(
                (o) => o.userId === cust.id && o.status !== 'Cancelled'
              );
              const totalSpent = custOrders.reduce((sum, o) => sum + o.grandTotal, 0);
              return (
                <tr key={cust.id} className="hover:bg-slate-50/70">
                  <td className="p-4 font-bold text-slate-900">{cust.name}</td>
                  <td className="p-4 text-xs text-slate-600">
                    <div>{cust.email}</div>
                    <div className="text-slate-400">{cust.phone}</div>
                  </td>
                  <td className="p-4 text-xs font-semibold text-slate-700">{cust.city}</td>
                  <td className="p-4 text-xs font-bold text-slate-800">{custOrders.length} orders</td>
                  <td className="p-4 font-black text-[#F85606]">{formatPKR(totalSpent)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================================
// ADMIN TAB 6: WEBSITE SETTINGS & PROMOTIONAL HERO BANNERS
// ============================================================================

function AdminWebsiteTab({ banners, setBanners, settings, setSettings, notify }) {
  const [newBannerTitle, setNewBannerTitle] = useState('');
  const [newBannerSubtitle, setNewBannerSubtitle] = useState('');
  const [newBannerImage, setNewBannerImage] = useState(
    'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1000&q=80'
  );

  const handleAddBanner = (e) => {
    e.preventDefault();
    if (!newBannerTitle.trim()) return;
    const created = {
      id: `ban-${Date.now()}`,
      title: newBannerTitle.trim(),
      subtitle: newBannerSubtitle.trim() || 'Shop official deals with Cash on Delivery.',
      badge: 'FEATURED PROMO',
      ctaText: 'Shop Now',
      targetCategory: 'all',
      bgGradient: 'from-[#F85606] via-[#e04800] to-[#1A1A2E]',
      image: newBannerImage.trim(),
      active: true
    };
    setBanners((prev) => [created, ...prev]);
    setNewBannerTitle('');
    setNewBannerSubtitle('');
    notify('Promotional hero banner added!');
  };

  const toggleBannerActive = (id) => {
    setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b)));
  };

  const deleteBanner = (id) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
    notify('Banner removed.', 'info');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-[#1A1A2E]">Website & Storefront Settings</h1>
        <p className="text-sm text-slate-500">
          Customize store branding, top announcement bar, shipping thresholds, and homepage hero banners
        </p>
      </div>

      {/* Store Settings Card */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-xs space-y-4">
        <h2 className="font-black text-base text-[#1A1A2E] border-b border-slate-100 pb-3">
          General Store Configuration
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">Store Name</label>
            <input
              type="text"
              value={settings.storeName}
              onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Top Announcement Promotional Bar
            </label>
            <input
              type="text"
              value={settings.announcementText}
              onChange={(e) => setSettings({ ...settings, announcementText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Standard Delivery Fee (Rs.)
            </label>
            <input
              type="number"
              value={settings.deliveryFee}
              onChange={(e) => setSettings({ ...settings, deliveryFee: Number(e.target.value) })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 mb-1">
              Free Shipping Threshold (Rs.)
            </label>
            <input
              type="number"
              value={settings.freeShippingThreshold}
              onChange={(e) =>
                setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-2">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-bold">
            <input
              type="checkbox"
              checked={settings.flashSaleActive}
              onChange={(e) => setSettings({ ...settings, flashSaleActive: e.target.checked })}
              className="accent-[#F85606] w-4 h-4"
            />
            <span>Enable Homepage Flash Sale Section</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-xs font-bold">
            <input
              type="checkbox"
              checked={settings.onlinePaymentEnabled}
              onChange={(e) =>
                setSettings({ ...settings, onlinePaymentEnabled: e.target.checked })
              }
              className="accent-[#F85606] w-4 h-4"
            />
            <span>Enable Online Payment Method at Checkout</span>
          </label>
          <button
            type="button"
            onClick={() => notify('Website settings saved!')}
            className="ml-auto px-5 py-2 rounded-xl bg-[#F85606] text-white text-xs font-extrabold"
          >
            Save Settings
          </button>
        </div>
      </div>

      {/* Homepage Hero Banners Manager */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-xs space-y-5">
        <h2 className="font-black text-base text-[#1A1A2E] border-b border-slate-100 pb-3">
          Homepage Promotional Hero Banners
        </h2>

        <form onSubmit={handleAddBanner} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            required
            type="text"
            value={newBannerTitle}
            onChange={(e) => setNewBannerTitle(e.target.value)}
            placeholder="Banner Headline..."
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <input
            type="text"
            value={newBannerSubtitle}
            onChange={(e) => setNewBannerSubtitle(e.target.value)}
            placeholder="Subtitle / Offer details..."
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
          />
          <div className="flex gap-2">
            <input
              type="text"
              value={newBannerImage}
              onChange={(e) => setNewBannerImage(e.target.value)}
              placeholder="Image URL..."
              className="flex-1 px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-mono"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-[#1A1A2E] hover:bg-[#F85606] text-white text-xs font-bold shrink-0 transition"
            >
              + Add Banner
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {banners.map((b) => (
            <div
              key={b.id}
              className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl border border-slate-100 bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <img src={b.image} alt="" className="w-16 h-12 rounded-xl object-cover" />
                <div>
                  <div className="font-bold text-sm text-slate-900">{b.title}</div>
                  <div className="text-xs text-slate-500 line-clamp-1">{b.subtitle}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleBannerActive(b.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    b.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                  }`}
                >
                  {b.active ? 'Active' : 'Hidden'}
                </button>
                <button
                  onClick={() => deleteBanner(b.id)}
                  className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}