import React, { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Crown, Play, Phone, Palette, Truck, Quote } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLanguage } from "@/contexts/LanguageContext";
import { useWhatsApp } from "@/hooks/use-whatsapp";
import { CategoryCard } from "@/components/CategoryCard";
import { ProductCard } from "@/components/ProductCard";
import { QuoteModal } from "@/components/QuoteModal";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ConfettiAnimation } from "@/components/ConfettiAnimation";
import type { Category, Product } from "@shared/schema";
import { HERO_STATS, CATEGORY_FILTERS, COMPANY_INFO, SOCIAL_LINKS, HERO_BACKGROUND_IMAGE } from "@/lib/constants";

export default function Home() {
  const { language, t, isRTL } = useLanguage();
  const { requestQuote, requestCustomOrder, requestDeliveryInfo, openGeneralChat } = useWhatsApp();
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  // Fetch categories
  const { data: categories, isLoading: categoriesLoading } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  // Fetch products
  const { data: products, isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = products?.filter(product => {
    if (selectedFilter === "all") return true;
    // Filter by category slug - this would require category data to be loaded with products
    return true; // For now, show all products
  }) || [];

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-etsy-cream">
      {/* Confetti Animation */}
      <ConfettiAnimation />
      
      {/* Header */}
      <header 
        className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-30"
        data-testid="header-main"
      >
        <div className="container mx-auto px-4 py-4">
          <div className={`flex justify-between items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className={`flex items-center space-x-3 ${isRTL ? 'space-x-reverse' : ''}`}>
              <div className="w-12 h-12 bg-royal-gold rounded-full flex items-center justify-center">
                <Crown className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-etsy-black">
                  EmooHandmade
                </h1>
                <p className="text-xs text-etsy-grey">
                  {t("cairoEgypt")}
                </p>
              </div>
            </div>
            
            <nav className={`hidden md:flex items-center space-x-8 ${isRTL ? 'space-x-reverse' : ''}`}>
              <a href="#home" className="text-etsy-black hover:text-etsy-orange transition-colors font-medium">
                {t("home")}
              </a>
              <a href="#products" className="text-etsy-black hover:text-etsy-orange transition-colors font-medium">
                {t("products")}
              </a>
              <a href="#about" className="text-etsy-black hover:text-etsy-orange transition-colors font-medium">
                {t("about")}
              </a>
              <a href="#contact" className="text-etsy-black hover:text-etsy-orange transition-colors font-medium">
                {t("contact")}
              </a>
            </nav>
            
            <div className={`flex items-center space-x-4 ${isRTL ? 'space-x-reverse' : ''}`}>
              <LanguageToggle />
              <Button
                onClick={() => setIsQuoteModalOpen(true)}
                className="bg-etsy-orange text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors flex items-center space-x-2 btn-etsy-primary"
                data-testid="button-get-quote"
              >
                <Quote className="w-4 h-4" />
                <span>{t("getQuote")}</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        data-testid="section-hero"
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${HERO_BACKGROUND_IMAGE}')`
          }}
        />
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="w-20 h-20 bg-royal-gold rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg animate-gentle-pulse">
              <Crown className="text-white text-2xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 leading-tight hero-title">
              {t("discoverHandmade")}
              <span className="text-royal-gold block">
                {t("elegance")}
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto hero-subtitle">
              {t("heroDescription")}
            </p>
          </div>
          
          {/* Hero Stats */}
          <div className={`flex flex-wrap justify-center gap-8 md:gap-16 mb-12 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="text-center" data-testid="stat-handcrafted-items">
              <div className="text-4xl md:text-5xl font-bold text-royal-gold mb-2">
                {HERO_STATS.handcraftedItems}
              </div>
              <div className="text-sm md:text-base text-gray-200">
                {t("handcraftedItems")}
              </div>
            </div>
            <div className="text-center" data-testid="stat-happy-customers">
              <div className="text-4xl md:text-5xl font-bold text-royal-gold mb-2">
                {HERO_STATS.happyCustomers}
              </div>
              <div className="text-sm md:text-base text-gray-200">
                {t("happyCustomers")}
              </div>
            </div>
            <div className="text-center" data-testid="stat-talented-artisans">
              <div className="text-4xl md:text-5xl font-bold text-royal-gold mb-2">
                {HERO_STATS.talentedArtisans}
              </div>
              <div className="text-sm md:text-base text-gray-200">
                {t("talentedArtisans")}
              </div>
            </div>
          </div>
          
          {/* Call to Action Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Button
              onClick={scrollToProducts}
              className="bg-etsy-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg btn-etsy-primary"
              data-testid="button-shop-now"
            >
              {t("shopNow")}
            </Button>
            <Button
              variant="outline"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-etsy-black transition-all duration-300 transform hover:scale-105"
              data-testid="button-watch-story"
            >
              <Play className="mr-2 w-5 h-5" />
              {t("watchOurStory")}
            </Button>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-gradient-to-r from-etsy-cream to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`${isRTL ? 'md:order-2' : ''}`}>
              <h2 className="text-4xl font-display font-bold text-etsy-black mb-6">
                {t("ourStory")}
              </h2>
              <p className="text-lg text-etsy-grey mb-6 leading-relaxed">
                {t("ourStoryDescription")}
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-etsy-orange mb-2">15+</div>
                  <div className="text-sm text-etsy-grey">{t("yearsExperience")}</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-etsy-orange mb-2">100%</div>
                  <div className="text-sm text-etsy-grey">{t("handmade")}</div>
                </div>
              </div>
            </div>
            <div className={`${isRTL ? 'md:order-1' : ''}`}>
              <img 
                src="/src/assets/artisan.png" 
                alt="Egyptian Artisan" 
                className="w-full rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Showcase */}
      <section className="py-20 bg-etsy-orange text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-6">
              {t("featuredCollection")}
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              {t("featuredCollectionDesc")}
            </p>
          </div>
          <div className="relative">
            <img 
              src="/src/assets/products-display.png" 
              alt="Featured Products" 
              className="w-full rounded-2xl shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <h3 className="text-2xl font-bold mb-2">{t("premiumQuality")}</h3>
              <p className="opacity-90">{t("traditionalCraftsmanship")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-etsy-black mb-6">
              {t("happyCustomers")}
            </h2>
            <p className="text-xl text-etsy-grey max-w-2xl mx-auto">
              {t("customerTestimonialsDesc")}
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/src/assets/customers.png" 
                alt="Happy Customers" 
                className="w-full rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-8">
              <div className="bg-etsy-cream p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-etsy-grey mb-4 italic">
                  "{t("testimonial1")}"
                </p>
                <div className="font-semibold text-etsy-black">- فاطمة أحمد</div>
              </div>
              <div className="bg-etsy-cream p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="text-etsy-grey mb-4 italic">
                  "{t("testimonial2")}"
                </p>
                <div className="font-semibold text-etsy-black">- Sarah Mohamed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 bg-gradient-to-r from-royal-gold to-etsy-orange text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-display font-bold mb-6">
            {t("specialOffer")}
          </h2>
          <p className="text-2xl mb-8 opacity-90">
            {t("twentyPercentOff")} - {t("limitedTime")}
          </p>
          <div className="flex justify-center space-x-8 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold">20%</div>
              <div className="text-sm opacity-75">{t("discount")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">✓</div>
              <div className="text-sm opacity-75">{t("freeShipping")}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">24h</div>
              <div className="text-sm opacity-75">{t("fastDelivery")}</div>
            </div>
          </div>
          <Button
            onClick={() => setIsQuoteModalOpen(true)}
            className="bg-white text-etsy-orange px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            {t("getQuoteNow")}
          </Button>
        </div>
      </section>

      {/* Categories Section */}
      <section 
        className="py-20 bg-etsy-cream" 
        id="categories"
        data-testid="section-categories"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-etsy-black mb-6">
              {t("ourProductCategories")}
            </h2>
            <p className="text-xl text-etsy-grey max-w-2xl mx-auto">
              {t("categoriesDescription")}
            </p>
          </div>
          
          {categoriesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="bg-gray-200 rounded-2xl h-96 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories?.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onBrowse={() => {
                    setSelectedFilter(category.slug);
                    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Products Section */}
      <section 
        className="py-20 bg-gray-50" 
        id="products"
        data-testid="section-products"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-etsy-black mb-6">
              {t("featuredProducts")}
            </h2>
            <p className="text-xl text-etsy-grey max-w-2xl mx-auto">
              {t("featuredProductsDesc")}
            </p>
          </div>
          
          {/* Category Filters */}
          <div className={`flex flex-wrap justify-center gap-4 mb-12 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {CATEGORY_FILTERS.map((filter) => (
              <Button
                key={filter.key}
                onClick={() => setSelectedFilter(filter.key)}
                variant={selectedFilter === filter.key ? "default" : "outline"}
                className={`
                  px-6 py-3 rounded-lg font-medium transition-colors
                  ${selectedFilter === filter.key 
                    ? "bg-etsy-orange text-white hover:bg-orange-600 btn-etsy-primary" 
                    : "bg-white text-etsy-black border border-gray-200 hover:bg-gray-50 btn-etsy-secondary"
                  }
                `}
                data-testid={`button-filter-${filter.key}`}
              >
                {language === "ar" ? filter.labelAr : filter.labelEn}
              </Button>
            ))}
          </div>
          
          {/* Products Grid */}
          {productsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white rounded-2xl h-96 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {filteredProducts.slice(0, 6).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
          
          <div className="text-center">
            <Button
              className="bg-etsy-orange text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-orange-600 transition-colors btn-etsy-primary"
              data-testid="button-load-more"
            >
              {t("loadMoreProducts")}
            </Button>
          </div>
        </div>
      </section>

      {/* WhatsApp Integration Section */}
      <section 
        className="py-20 bg-etsy-orange text-white"
        data-testid="section-whatsapp"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              {t("readyToOrder")}
            </h2>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto">
              {t("whatsappDescription")}
            </p>
          </div>
          
          <div className={`flex flex-col md:flex-row gap-8 items-center justify-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="bg-white bg-opacity-10 rounded-2xl p-8 text-center flex-1 max-w-md">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Quote className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t("quickQuote")}</h3>
              <p className="text-orange-100 mb-6">{t("quickQuoteDesc")}</p>
              <Button
                onClick={() => requestQuote()}
                className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors flex items-center space-x-2 mx-auto"
                data-testid="button-whatsapp-quote"
              >
                <i className="fab fa-whatsapp" />
                <span>{t("getQuote")}</span>
              </Button>
            </div>
            
            <div className="bg-white bg-opacity-10 rounded-2xl p-8 text-center flex-1 max-w-md">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Palette className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t("customOrders")}</h3>
              <p className="text-orange-100 mb-6">{t("customOrdersDesc")}</p>
              <Button
                onClick={requestCustomOrder}
                className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center space-x-2 mx-auto"
                data-testid="button-whatsapp-custom"
              >
                <i className="fab fa-whatsapp" />
                <span>{t("customOrders")}</span>
              </Button>
            </div>
            
            <div className="bg-white bg-opacity-10 rounded-2xl p-8 text-center flex-1 max-w-md">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Truck className="text-white text-2xl" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t("deliveryInfo")}</h3>
              <p className="text-orange-100 mb-6">{t("deliveryInfoDesc")}</p>
              <Button
                onClick={requestDeliveryInfo}
                className="bg-purple-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors flex items-center space-x-2 mx-auto"
                data-testid="button-whatsapp-delivery"
              >
                <i className="fab fa-whatsapp" />
                <span>{t("deliveryInfo")}</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer 
        className="bg-etsy-black text-white py-16"
        data-testid="footer-main"
      >
        <div className="container mx-auto px-4">
          <div className={`grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 ${isRTL ? 'text-right' : 'text-left'}`}>
            <div className="col-span-1 md:col-span-2">
              <div className={`flex items-center space-x-3 mb-6 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className="w-12 h-12 bg-royal-gold rounded-full flex items-center justify-center">
                  <Crown className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold">EmooHandmade</h3>
                  <p className="text-sm text-gray-400">{t("luxuryEgyptian")}</p>
                </div>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                {language === "ar" ? COMPANY_INFO.description.ar : COMPANY_INFO.description.en}
              </p>
              <div className={`flex space-x-4 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <a 
                  href={SOCIAL_LINKS.facebook}
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-etsy-orange transition-colors"
                  data-testid="link-facebook"
                >
                  <i className="fab fa-facebook-f" />
                </a>
                <a 
                  href={SOCIAL_LINKS.instagram}
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-etsy-orange transition-colors"
                  data-testid="link-instagram"
                >
                  <i className="fab fa-instagram" />
                </a>
                <a 
                  href={SOCIAL_LINKS.whatsapp}
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-etsy-orange transition-colors"
                  data-testid="link-whatsapp"
                >
                  <i className="fab fa-whatsapp" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">{t("quickLinks")}</h4>
              <ul className="space-y-3">
                <li><a href="#home" className="text-gray-300 hover:text-etsy-orange transition-colors">{t("home")}</a></li>
                <li><a href="#products" className="text-gray-300 hover:text-etsy-orange transition-colors">{t("products")}</a></li>
                <li><a href="#categories" className="text-gray-300 hover:text-etsy-orange transition-colors">{t("ourProductCategories")}</a></li>
                <li><a href="#about" className="text-gray-300 hover:text-etsy-orange transition-colors">{t("about")}</a></li>
                <li><a href="#contact" className="text-gray-300 hover:text-etsy-orange transition-colors">{t("contact")}</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-6">{t("contactInfo")}</h4>
              <ul className="space-y-3">
                <li className={`flex items-center space-x-2 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <i className="fas fa-map-marker-alt text-etsy-orange" />
                  <span className="text-gray-300">{t("cairoEgypt")}</span>
                </li>
                <li className={`flex items-center space-x-2 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <Phone className="text-etsy-orange w-4 h-4" />
                  <span className="text-gray-300">{COMPANY_INFO.phone}</span>
                </li>
                <li className={`flex items-center space-x-2 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <i className="fas fa-envelope text-etsy-orange" />
                  <span className="text-gray-300">{COMPANY_INFO.email}</span>
                </li>
                <li className={`flex items-center space-x-2 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <i className="fab fa-whatsapp text-etsy-orange" />
                  <span className="text-gray-300">{t("whatsappOrders")}</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className={`border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center ${isRTL ? 'md:flex-row-reverse' : ''}`}>
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 EmooHandmade. {t("allRightsReserved")}
            </div>
            <div className={`flex items-center space-x-6 text-sm ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <a href="#" className="text-gray-400 hover:text-etsy-orange transition-colors">{t("privacyPolicy")}</a>
              <a href="#" className="text-gray-400 hover:text-etsy-orange transition-colors">{t("termsOfService")}</a>
              <a href="#" className="text-gray-400 hover:text-etsy-orange transition-colors">{t("shippingInfo")}</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-4 left-4 z-50 no-print">
        <Button
          onClick={openGeneralChat}
          className="w-16 h-16 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 transform hover:scale-110 flex items-center justify-center animate-pulse p-0"
          data-testid="button-floating-whatsapp"
        >
          <i className="fab fa-whatsapp text-2xl" />
        </Button>
      </div>

      {/* Quote Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </div>
  );
}
