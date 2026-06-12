import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Star,
  Heart,
  Gift,
  Sparkles,
  Phone,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Flower2,
  Send,
  CheckCircle,
  Quote,
  Instagram,
  Facebook,
  Truck,
  Package,
  Clock,
  Shield,
  Award,
  Users,
  Palette,
  ArrowRight,
} from 'lucide-react';

import oneImage from './asstes/one.jpeg';
import twoImage from './asstes/two.jpeg';
import threeImage from './asstes/three.jpeg';
import fourImage from './asstes/four.jpeg';
import fiveImage from './asstes/five.jpeg';
import sixImage from './asstes/sixteen.jpeg';
import sevenImage from './asstes/seven.jpeg';
import eightImage from './asstes/eight.jpeg';
import nineImage from './asstes/nine.jpeg';
import tenImage from './asstes/ten.jpeg';
import elevenImage from './asstes/eleven.jpeg';
import thirteenImage from './asstes/thirteen.jpeg';
import fourteenImage from './asstes/fourteen.jpeg';
import fifteenImage from './asstes/fiveteen.jpeg';
import sixteenImage from './asstes/sixteen.jpeg';
import seventeenImage from './asstes/seventeen.jpeg';
import eighteenImage from './asstes/eighteen.jpeg';
import nineteenImage from './asstes/nineteen.jpeg';
import twentyImage from './asstes/twenty.jpeg';
import sizImage from './asstes/siz.jpeg';
import tewleImage from './asstes/tewle.jpeg';

const pipeCleanerImages = [
  oneImage,
  twoImage,
  threeImage,
  fourImage,
  fiveImage,
  sixImage,
  sevenImage,
  eightImage,
  nineImage,
  tenImage,
  elevenImage,
  thirteenImage,
  fourteenImage,
  fifteenImage,
  sixteenImage,
  seventeenImage,
  eighteenImage,
  nineteenImage,
  twentyImage,
  sizImage,
];

// Product data
const products = [
  {
    id: 1,
    name: 'Rose Romance Bouquet',
    category: 'Bouquets',
    price: '₹899',
    image: pipeCleanerImages[0],
    isNew: true,
    bestseller: true,
  },
  {
    id: 2,
    name: 'Sunshine Sunflower Vase',
    category: 'Vases',
    price: '₹1,299',
    image: pipeCleanerImages[1],
    isNew: true,
  },
  {
    id: 3,
    name: 'Lavender Dreams Bouquet',
    category: 'Bouquets',
    price: '₹999',
    image: pipeCleanerImages[2],
    bestseller: true,
  },
  {
    id: 4,
    name: 'Spring Garden Vase',
    category: 'Vases',
    price: '₹1,499',
    image: pipeCleanerImages[3],
  },
  {
    id: 5,
    name: 'Peony Paradise',
    category: 'Bouquets',
    price: '₹1,099',
    image: pipeCleanerImages[4],
    isNew: true,
  },
  {
    id: 6,
    name: 'Heartfelt Gift Box',
    category: 'Gifts',
    price: '₹799',
    image: pipeCleanerImages[5],
    bestseller: true,
  },

  {
    id: 7,
    name: 'Mini Succulent Set',
    category: 'Gifts',
    price: '₹649',
    image: pipeCleanerImages[6],
  },
  {
    id: 8,
    name: 'Cherry Blossom Elegance',
    category: 'Vases',
    price: '₹1,799',
    image: pipeCleanerImages[7],
    isNew: true,
  },
  {
    id: 9,
    name: 'Wildflower Meadow',
    category: 'Bouquets',
    price: '₹949',
    image: pipeCleanerImages[8],
  },
  {
    id: 10,
    name: 'Tulip Treasure',
    category: 'Bouquets',
    price: '₹1,199',
    image: pipeCleanerImages[9],
  },
  {
    id: 11,
    name: 'Bride\'s Bouquet',
    category: 'Bouquets',
    price: '₹2,499',
    image: pipeCleanerImages[10],
    bestseller: true,
  },
  {
    id: 12,
    name: 'Birthday Surprise Box',
    category: 'Gifts',
    price: '₹1,199',
    image: pipeCleanerImages[11],
  },
];


const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Bride',
    image: pipeCleanerImages[0],
    text: 'PipeBloom made my wedding absolutely magical! The bridal bouquet was stunning and exactly what I dreamed of. Sindhu was so patient and understood my vision perfectly. Every detail was flawless.',
    rating: 5,
    location: 'Batticalo',
  },
  {
    id: 2,
    name: 'Ananya Patel',
    role: 'Repeat Customer',
    image: pipeCleanerImages[1],
    text: 'I\'ve ordered 5 times now and each piece is more beautiful than the last! The quality is exceptional and the attention to detail is remarkable. My mother cried happy tears receiving her birthday bouquet.',
    rating: 5,
    location: 'Batticalo',
  },
  {
    id: 3,
    name: 'Rahul Mehta',
    role: 'Corporate Client',
    image: pipeCleanerImages[2],
    text: 'Ordered 30 custom vases for our office Diwali gifts. Sindhu and her team delivered beyond expectations. The packaging was beautiful and our clients loved them! Will definitely order again.',
    rating: 5,
    location: 'Batticalo',
  },
  {
    id: 4,
    name: 'Sneha Kapoor',
    role: 'Birthday Gift',
    image: pipeCleanerImages[3],
    text: 'The personalized gift box I ordered for my sister\'s birthday was a hit! She loved it so much she\'s already ordered one for her friend. The handmade quality really shows.',
    rating: 5,
    location: 'Batticalo',
  },
];


const categories = ['All', 'Bouquets', 'Vases', 'Gifts'];

const whatsappNumber = '94763818745';
const whatsappLink = `https://wa.me/${whatsappNumber}`;


function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const navLinks = [
    { href: '#products', label: 'Products' },
    { href: '#new-arrivals', label: 'New Arrivals' },
    { href: '#about', label: 'About' },
    { href: '#testimonials', label: 'Reviews' },
    { href: '#custom-orders', label: 'Custom Orders' },
    { href: '#delivery', label: 'Delivery' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-soft'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 sm:h-20 py-2">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <div className={`p-2 rounded-xl transition-all duration-300 ${
                isScrolled ? 'bg-pink-100' : 'bg-white/80'
              }`}>
                <Flower2 className="w-7 h-7 text-pink-500 group-hover:text-pink-600 transition-colors" />
              </div>
              <div>
                <span className={`font-serif text-xl sm:text-2xl font-semibold transition-colors block leading-tight ${
                  isScrolled ? 'text-gray-800' : 'text-gray-800'
                }`}>
                  PipeBloom Creations
                </span>
                <span className="text-xs text-pink-500 font-medium tracking-widest uppercase">
                  Handmade with Love
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-all hover:text-pink-500 relative group ${
                    isScrolled ? 'text-gray-600' : 'text-gray-600'
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 transition-all group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Order Button */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <Phone className="w-4 h-4" />
                Order Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-pink-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-cream-200">
              <div className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-gray-600 font-medium hover:text-pink-500 transition-colors py-2"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full justify-center mt-2"
                >
                  <Phone className="w-4 h-4" />
                  Order on WhatsApp
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero pt-20">
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-24 left-10 w-64 h-64 bg-pink-200/40 rounded-full blur-3xl animate-pulse-soft" />
          <div className="absolute bottom-40 right-20 w-96 h-96 bg-lavender-200/40 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-rose-200/30 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: '2s' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left order-2 lg:order-1 animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full text-pink-600 text-sm font-medium mb-6 shadow-soft">
                <Sparkles className="w-4 h-4" />
<span>Handcrafted with Love by Sindu</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-gray-800 leading-tight mb-6">
                Artisan
                <span className="block gradient-text">Pipe Cleaner</span>
                Flowers & Gifts
              </h1>

              <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Discover exquisite handmade flower bouquets, decorative vases, and unique gifts. Each piece is lovingly crafted to bring lasting beauty to your special moments.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
                <a href="#products" className="btn-primary">
                  <ShoppingBag className="w-5 h-5" />
                  Shop Collection
                </a>
                <a href="#custom-orders" className="btn-secondary">
                  <Heart className="w-5 h-5" />
                  Custom Orders
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Award className="w-4 h-4 text-pink-500" />
                  <span>500+ Happy Customers</span>
                </div>
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Shield className="w-4 h-4 text-pink-500" />
                  <span>100% Handmade</span>
                </div>
                <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
                  <Truck className="w-4 h-4 text-pink-500" />
                  <span>Pan India Delivery</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="order-1 lg:order-2 animate-fade-in">
              <div className="relative">
                {/* Background decoration */}
                <div className="absolute -inset-6 bg-gradient-to-br from-pink-200/60 via-lavender-200/40 to-rose-200/50 rounded-[3rem] blur-2xl" />

                <div className="relative">
                  <img
                    src={pipeCleanerImages[5]}
                    alt="Beautiful handmade pipe cleaner flower bouquet"
                    className="relative rounded-[2.5rem] shadow-luxury w-full aspect-square object-cover border-4 border-white"
                  />

                  {/* Floating Stats Card */}
                  <div className="absolute -bottom-4 -left-4 sm:bottom-6 sm:left-6 bg-white rounded-2xl shadow-luxury p-5 animate-float">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-pink-600 rounded-xl flex items-center justify-center">
                        <Users className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <p className="font-serif text-2xl text-gray-800">500+</p>
                        <p className="text-sm text-gray-500">Happy Customers</p>
                      </div>
                    </div>
                  </div>

                  {/* Floating Bestseller Badge */}
                  <div className="absolute -top-2 -right-2 sm:top-6 sm:right-6 bg-gradient-to-r from-gold-400 to-gold-500 text-white rounded-2xl shadow-lg px-4 py-3 animate-float" style={{ animationDelay: '0.5s' }}>
                    <div className="flex items-center gap-2">
                      <Star className="w-5 h-5 fill-white" />
                      <div>
                        <p className="font-semibold text-sm">Bestseller</p>
                        <p className="text-xs opacity-90">Rose Collection</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-pink-300 rounded-full flex items-start justify-center p-1.5">
            <div className="w-1.5 h-2.5 bg-pink-400 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Product Gallery Section */}
      <section id="products" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-14">
            <span className="section-subtitle mb-4">
              <ShoppingBag className="w-4 h-4" />
              Our Collection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-800 mb-4 mt-4">
              Handcrafted with Love
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Each creation is meticulously handcrafted using premium pipe cleaners,
              designed to bring lasting beauty to your space.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg'
                    : 'bg-cream-100 text-gray-600 hover:bg-cream-200 hover:shadow'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Grid - Instagram Style */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="product-card group">
                <div className="relative overflow-hidden aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.isNew && (
                      <span className="px-3 py-1 bg-gradient-to-r from-lavender-500 to-lavender-600 text-white text-xs font-semibold rounded-full">
                        NEW
                      </span>
                    )}
                    {product.bestseller && (
                      <span className="px-3 py-1 bg-gradient-to-r from-gold-400 to-gold-500 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3 fill-white" />
                        BESTSELLER
                      </span>
                    )}
                  </div>

                  {/* WhatsApp Button - appears on hover */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <a
                      href={`${whatsappLink}?text=Hi! I'm interested in ordering "${product.name}" (${product.price}). Please share more details.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#25D366] text-white px-6 py-3 rounded-full font-semibold flex items-center gap-2 shadow-lg hover:bg-[#20ba5a] transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                    >
                      <Phone className="w-5 h-5" />
                      Order Now
                    </a>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-4 sm:p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-lavender-600 uppercase tracking-wider">
                      {product.category}
                    </span>
                    <span className="font-serif text-lg sm:text-xl text-pink-600">
                      {product.price}
                    </span>
                  </div>
                  <h3 className="font-serif text-base sm:text-lg text-gray-800 mb-3">
                    {product.name}
                  </h3>

                  {/* Mobile WhatsApp Button - always visible */}
                  <a
                    href={`${whatsappLink}?text=Hi! I'm interested in ordering "${product.name}" (${product.price}). Please share more details.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full sm:hidden"
                  >
                    <Phone className="w-4 h-4" />
                    Order
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex"
            >
              View Full Catalog
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section id="new-arrivals" className="py-20 sm:py-28 bg-gradient-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div>
              <span className="section-subtitle mb-4">
                <Sparkles className="w-4 h-4" />
                Fresh Arrivals
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-800 mt-4 mb-6">
                New This Season
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Explore our latest handcrafted creations, designed with fresh inspiration
                and premium materials. Each new piece brings a unique touch of artistry
                to your collection.
              </p>

              {/* Feature List */}
              <div className="space-y-4 mb-8">
                {[
                  { title: 'Rose Romance Collection', desc: 'Delicate pink & coral blooms' },
                  { title: 'Lavender Dream Series', desc: 'Soft purple elegance' },
                  { title: 'Spring Garden Essentials', desc: 'Mixed wildflower arrangements' },
                  { title: 'Premium Gift Sets', desc: 'Perfect for gifting' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-soft hover:shadow-card transition-shadow">
                    <div className="w-11 h-11 bg-gradient-to-br from-pink-100 to-lavender-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Flower2 className="w-5 h-5 text-pink-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a href="#products" className="btn-primary">
                <ShoppingBag className="w-5 h-5" />
                Explore Collection
              </a>
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-4 sm:space-y-6">
                <div className="product-card overflow-hidden">
                  <img
                    src={pipeCleanerImages[4]}
                    alt="New arrival - Spring flowers"
                    className="w-full aspect-[3/4] object-cover"
                  />
                </div>
                <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-6 text-white">
                  <Gift className="w-8 h-8 mb-4" />
                  <h4 className="font-serif text-xl mb-2">Gift Wrapping</h4>
                  <p className="text-sm text-pink-100">Free gift wrapping on orders above ₹999</p>
                </div>
              </div>
              <div className="space-y-4 sm:space-y-6 pt-6 sm:pt-12">
                <div className="bg-gradient-to-br from-lavender-500 to-lavender-600 rounded-2xl p-6 text-white">
                  <Palette className="w-8 h-8 mb-4" />
                  <h4 className="font-serif text-xl mb-2">Custom Colors</h4>
                  <p className="text-sm text-lavender-100">Choose your favorite shades</p>
                </div>
                <div className="product-card overflow-hidden">
                  <img
                    src={pipeCleanerImages[9]}
                    alt="New arrival - Peonies"
                    className="w-full aspect-[3/4] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 sm:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-6 bg-gradient-to-br from-pink-100 via-lavender-100 to-cream-200 rounded-[3rem] blur-2xl opacity-60" />
              <img
                src={pipeCleanerImages[6]}
                alt="Sindhu crafting handmade flowers"
                className="relative rounded-[2rem] shadow-luxury w-full aspect-[4/3] object-cover"
              />

              {/* Stats Card */}
              <div className="absolute -bottom-6 -right-6 sm:-right-8 bg-white rounded-2xl shadow-luxury p-6 min-w-[200px]">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <p className="font-serif text-3xl gradient-text">500+</p>
                    <p className="text-xs text-gray-500 mt-1">Happy Clients</p>
                  </div>
                  <div className="text-center">
                    <p className="font-serif text-3xl gradient-text">2K+</p>
                    <p className="text-xs text-gray-500 mt-1">Orders Delivered</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="order-1 lg:order-2">
              <span className="section-subtitle mb-4">
                <Heart className="w-4 h-4" />
                Our Story
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-800 mt-4 mb-6">
Meet Sindu, The Heart Behind PipeBloom
              </h2>

              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  <span className="font-semibold text-gray-800">PipeBloom Creations</span> was born from a simple passion:
                  creating beauty with my own hands. What started as a hobby during quiet
                  afternoons has blossomed into a thriving business that brings joy
                  to homes across India.
                </p>
                <p>
                  I'm <span className="font-semibold text-pink-600">Sindhu</span>, founder and artisan behind every piece you see here.
                  Each flower is carefully crafted, petal by petal, using premium pipe cleaners
                  and materials sourced with love. I believe that handmade gifts carry a special
                  warmth that mass-produced items simply cannot replicate.
                </p>
                <p>
                  Whether it's a wedding bouquet that becomes a cherished keepsake, a birthday
                  gift that brings tears of joy, or a home decor piece that brightens someone's
                  day – I pour my heart into creating pieces that make moments memorable.
                </p>
              </div>

              {/* Quality Points */}
              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                {[
                  { icon: Heart, title: 'Made with Love', desc: 'Every piece unique' },
                  { icon: Star, title: 'Premium Quality', desc: 'Finest materials' },
                  { icon: Gift, title: 'Beautifully Packaged', desc: 'Gift-ready delivery' },
                  { icon: Shield, title: '100% Handmade', desc: 'Crafted with care' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-cream-50 rounded-xl">
                    <item.icon className="w-6 h-6 text-pink-500 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-gray-800">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 sm:py-28 bg-gradient-to-br from-pink-50 via-cream-50 to-lavender-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-14">
            <span className="section-subtitle mb-4">
              <Heart className="w-4 h-4" />
              Customer Love
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-800 mt-4 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Real stories from real customers who made PipeBloom part of their special moments.
            </p>
          </div>

          {/* Testimonials Carousel */}
          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
              >
                {testimonials.map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className="w-full flex-shrink-0 px-4"
                  >
                    <div className="bg-white rounded-3xl shadow-card p-8 sm:p-10">
                      <Quote className="w-10 h-10 text-pink-200 mb-6" />
                      <p className="text-gray-700 text-lg sm:text-xl leading-relaxed mb-8">
                        "{testimonial.text}"
                      </p>
                      <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center justify-center gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-5 h-5 text-gold-400 fill-gold-400"
                            />
                          ))}
                        </div>
                        <div className="flex items-center gap-4">
                          <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-14 h-14 rounded-full object-cover border-2 border-pink-100"
                          />
                          <div>
                            <h4 className="font-semibold text-gray-800">
                              {testimonial.name}
                            </h4>
                            <p className="text-sm text-gray-500">{testimonial.role} • {testimonial.location}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <button
              onClick={() =>
                setCurrentTestimonial((prev) =>
                  prev === 0 ? testimonials.length - 1 : prev - 1
                )
              }
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-pink-50 transition-colors z-10"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <button
              onClick={() =>
                setCurrentTestimonial((prev) =>
                  prev === testimonials.length - 1 ? 0 : prev + 1
                )
              }
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-6 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-pink-50 transition-colors z-10"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentTestimonial === idx
                      ? 'w-8 bg-pink-500'
                      : 'w-2 bg-pink-200 hover:bg-pink-300'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Custom Orders Section */}
      <section id="custom-orders" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Grid */}
            <div className="relative order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-4 sm:space-y-6">
                  <div className="product-card overflow-hidden">
                    <img
                      src={pipeCleanerImages[7]}
                      alt="Custom wedding bouquet"
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                  <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-6 text-white">
                    <Palette className="w-8 h-8 mb-3" />
                    <h4 className="font-serif text-lg mb-2">Any Color</h4>
                    <p className="text-sm text-pink-100">Match your theme perfectly</p>
                  </div>
                </div>
                <div className="space-y-4 sm:space-y-6 pt-6 sm:pt-12">
                  <div className="bg-gradient-to-br from-lavender-500 to-lavender-600 rounded-2xl p-6 text-white">
                    <Gift className="w-8 h-8 mb-3" />
                    <h4 className="font-serif text-lg mb-2">Gift Ready</h4>
                    <p className="text-sm text-lavender-100">Premium packaging</p>
                  </div>
                  <div className="product-card overflow-hidden">
                    <img
                      src={pipeCleanerImages[8]}
                      alt="Custom floral arrangement"
                      className="w-full aspect-square object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Text Content */}
            <div className="order-1 lg:order-2">
              <span className="section-subtitle mb-4">
                <Sparkles className="w-4 h-4" />
                Just For You
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-800 mt-4 mb-6">
                Create Your Custom Order
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Have a specific vision in mind? We specialize in bringing your ideas to life.
                From wedding bouquets to corporate gifts, let Sindhu create something
                uniquely perfect for you.
              </p>

              {/* Custom Order Options */}
              <div className="space-y-4 mb-8">
                {[
                  { title: 'Wedding & Bridal Bouquets', desc: 'Custom designs for your special day' },
                  { title: 'Corporate & Bulk Orders', desc: 'Branded gifts for events & giveaways' },
                  { title: 'Personalized Gift Boxes', desc: 'Add names, dates & special messages' },
                  { title: 'Theme-Based Creations', desc: 'Match any color palette or theme' },
                  { title: 'Home Decor Sets', desc: 'Custom arrangements for your space' },
                  { title: 'Anniversary Specials', desc: 'Celebrate milestone moments' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 p-4 bg-cream-50 rounded-xl hover:bg-pink-50 transition-colors"
                  >
                    <div className="w-9 h-9 bg-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={`${whatsappLink}?text=Hi Sindhu! I'm interested in placing a custom order. Please share details about the process.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp-large"
              >
                <Send className="w-5 h-5" />
                Request Custom Order
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Information Section */}
      <section id="delivery" className="py-20 sm:py-28 bg-gradient-to-br from-cream-50 via-white to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-14">
            <span className="section-subtitle mb-4">
              <Truck className="w-4 h-4" />
              Delivery Info
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-800 mt-4 mb-4">
              We Deliver Happiness Pan-India
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Premium packaging and reliable shipping to ensure your handmade treasures
              arrive safely and beautifully.
            </p>
          </div>

          {/* Delivery Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Package,
                title: 'Premium Packaging',
                desc: 'Each order is carefully packed in elegant gift-ready packaging with protective layers.',
                color: 'pink',
              },
              {
                icon: Truck,
                title: 'Pan-India Shipping',
                desc: 'We deliver to all major cities and towns across India via trusted courier partners.',
                color: 'lavender',
              },
              {
                icon: Clock,
                title: 'Quick Turnaround',
                desc: 'Standard orders shipped within 3-5 days. Express delivery available on request.',
                color: 'pink',
              },
              {
                icon: Shield,
                title: 'Safe Delivery',
                desc: '100% damage-free delivery guarantee. We replace any product damaged in transit.',
                color: 'lavender',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl shadow-card p-6 text-center hover:shadow-luxury transition-shadow"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 ${
                  item.color === 'pink'
                    ? 'bg-gradient-to-br from-pink-100 to-pink-200'
                    : 'bg-gradient-to-br from-lavender-100 to-lavender-200'
                }`}>
                  <item.icon className={`w-8 h-8 ${
                    item.color === 'pink' ? 'text-pink-500' : 'text-lavender-600'
                  }`} />
                </div>
                <h3 className="font-serif text-xl text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Delivery Timeline */}
          <div className="mt-14">
            <h3 className="font-serif text-2xl text-gray-800 text-center mb-8">How It Works</h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {[
                { step: '1', title: 'Order on WhatsApp', desc: 'Share your requirements' },
                { step: '2', title: 'Confirm Details', desc: 'Finalize design & payment' },
                { step: '3', title: 'Handcrafted', desc: 'Made with care for you' },
                { step: '4', title: 'Shipped', desc: 'Carefully packed & sent' },
              ].map((item, idx, arr) => (
                <div key={idx} className="flex items-center">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-14 h-14 bg-gradient-to-r from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white font-serif text-xl mb-3">
                      {item.step}
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                  {idx < arr.length - 1 && (
                    <ArrowRight className="hidden md:block w-8 h-8 text-pink-300 mx-4 flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <span className="section-subtitle mb-4">
                <Phone className="w-4 h-4" />
                Get in Touch
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-gray-800 mt-4 mb-6">
Let's Connect
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Have questions? Want to discuss a custom order? I'd love to hear from you.
                Reach out through any of these channels and I'll respond within 24 hours.
              </p>

              {/* Contact Methods */}
              <div className="space-y-4 mb-10">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-gradient-to-r from-[#25D366]/10 to-[#25D366]/5 rounded-2xl hover:shadow-soft transition-shadow group"
                >
                  <div className="w-14 h-14 bg-[#25D366] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">WhatsApp</h4>
<p className="text-gray-500">94 76 381 8745</p>
                  </div>
                </a>

                <a
                  href="https://instagram.com/pipebloomcreations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-gradient-to-r from-pink-100/50 to-pink-50 rounded-2xl hover:shadow-soft transition-shadow group"
                >
                  <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Instagram</h4>
                    <p className="text-gray-500">@pipebloomcreations</p>
                  </div>
                </a>

                <a
                  href="https://facebook.com/pipebloomcreations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 bg-gradient-to-r from-blue-100/50 to-blue-50 rounded-2xl hover:shadow-soft transition-shadow group"
                >
                  <div className="w-14 h-14 bg-[#1877F2] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <Facebook className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Facebook</h4>
                    <p className="text-gray-500">PipeBloom Creations</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-lavender-100/50 to-lavender-50 rounded-2xl">
                  <div className="w-14 h-14 bg-lavender-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Location</h4>
<p className="text-gray-500">Based in Batticalo, Sri Lanka • Ships to Sri Lanka</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA Card */}
            <div className="flex items-center justify-center">
              <div className="bg-gradient-to-br from-cream-50 via-white to-pink-50 rounded-3xl shadow-luxury p-8 sm:p-10 max-w-md w-full text-center border border-cream-200">
                <div className="w-24 h-24 bg-[#25D366] rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Phone className="w-12 h-12 text-white" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-gray-800 mb-4">
                  Order on WhatsApp
                </h3>
<p className="text-gray-600 mb-8 leading-relaxed">
                  Fastest way to reach us! Message Sindu directly for orders,
                  custom requests, or any questions. Response within 24 hours.
                </p>
                <a
href={`${whatsappLink}?text=Hi Sindu! I found your website and would like to place an order.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp-large w-full"
                >
                  <Phone className="w-6 h-6" />
                  Chat Now
                </a>
                <p className="text-sm text-gray-400 mt-4 flex items-center justify-center gap-2">
                  <Clock className="w-4 h-4" />
                  Usually replies within hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-pink-500/20 rounded-xl">
                  <Flower2 className="w-7 h-7 text-pink-400" />
                </div>
                <span className="font-serif text-xl font-semibold">
                  PipeBloom Creations
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Handmade pipe cleaner flowers and gifts, crafted with love
by Sindu. Bringing beauty and joy to celebrations across India.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4 text-gray-100">Quick Links</h4>
              <ul className="space-y-2">
                {['Products', 'New Arrivals', 'About Us', 'Custom Orders', 'Delivery'].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase().replace(' ', '-')}`}
                        className="text-gray-400 hover:text-pink-400 transition-colors text-sm"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="font-semibold mb-4 text-gray-100">Categories</h4>
              <ul className="space-y-2">
                {['Bouquets', 'Vases', 'Gifts', 'Wedding Collection', 'Corporate Gifts'].map((cat) => (
                  <li key={cat}>
                    <a
                      href="#products"
                      className="text-gray-400 hover:text-pink-400 transition-colors text-sm"
                    >
                      {cat}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4 text-gray-100">Contact</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-[#25D366] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
94 76 381 8745
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/pipebloomcreations"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-pink-400 transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    @pipebloomcreations
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com/pipebloomcreations"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                    PipeBloom Creations
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} PipeBloom Creations. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-1">
Made with <Heart className="w-4 h-4 text-pink-500 fill-pink-500" /> by Sindu
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all flex items-center gap-2 animate-pulse-soft"
        aria-label="Order on WhatsApp"
      >
        <Phone className="w-6 h-6" />
        <span className="hidden sm:inline font-medium pr-1">Order Now</span>
      </a>
    </div>
  );
}

export default App;
