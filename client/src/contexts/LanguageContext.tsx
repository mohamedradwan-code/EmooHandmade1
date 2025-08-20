import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isRTL: boolean;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    home: "Home",
    products: "Products",
    about: "About",
    contact: "Contact",
    getQuote: "Get Quote",
    
    // Hero section
    discoverHandmade: "Discover Handmade",
    elegance: "Elegance",
    heroDescription: "A luxury collection of handcrafted goods made with love and precision. From printed mugs to embroidered baby clothes and elegant wedding hoops.",
    handcraftedItems: "Handcrafted Items",
    happyCustomers: "Happy Customers",
    talentedArtisans: "Talented Artisans",
    shopNow: "Shop Now",
    watchOurStory: "Watch Our Story",
    
    // Categories
    ourProductCategories: "Our Product Categories",
    categoriesDescription: "Discover our diverse collection of handmade products crafted with love and precision",
    printedMugs: "Printed Mugs",
    printedMugsDesc: "Custom designs on premium ceramic mugs",
    babyClothes: "Baby Clothes",
    babyClothesDesc: "Soft embroidered clothing for little ones",
    weddingHoops: "Wedding Hoops",
    weddingHoopsDesc: "Elegant wooden hoops for special occasions",
    embroideredNecklaces: "Embroidered Necklaces",
    embroideredNecklacesDesc: "Handcrafted jewelry with intricate embroidery",
    embroideredNapkins: "Embroidered Napkins",
    embroideredNapkinsDesc: "Professional quality embroidered table linens",
    browseCollection: "Browse Collection",
    availableItems: "Available Items",
    
    // Products
    featuredProducts: "Featured Products",
    featuredProductsDesc: "Discover our luxury collection of handcrafted items made with love and precision by talented artisans",
    allProducts: "All Products",
    priceOnRequest: "Price on Request",
    twentyPercentOff: "20% Off This Month",
    requestPrice: "Request Price",
    reviews: "reviews",
    loadMoreProducts: "Load More Products",
    
    // WhatsApp integration
    readyToOrder: "Ready to Order?",
    whatsappDescription: "Contact us directly on WhatsApp for instant quotes, custom orders, and personalized service",
    quickQuote: "Quick Quote",
    quickQuoteDesc: "Get instant pricing for any product. Send us a photo or description and we'll respond within minutes.",
    customOrders: "Custom Orders",
    customOrdersDesc: "Need something unique? We create custom embroidery, prints, and designs tailored to your specifications.",
    deliveryInfo: "Delivery Info",
    deliveryInfoDesc: "Based in Cairo, Egypt with nationwide delivery. Ask about shipping costs and delivery times.",
    
    // Calculator
    quickCalculator: "Quick Calculator",
    
    // Footer
    luxuryEgyptian: "Luxury Egyptian Embroidery",
    footerDescription: "Creating beautiful handcrafted goods with traditional Egyptian embroidery techniques. Each piece is made with love, precision, and cultural authenticity.",
    quickLinks: "Quick Links",
    contactInfo: "Contact Info",
    allRightsReserved: "All rights reserved. | Made with ❤️ in Cairo, Egypt",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    shippingInfo: "Shipping Info",
    
    // Audio player
    hotelAmbiance: "Hotel Ambiance",
    
    // New sections
    ourStory: "Our Story",
    ourStoryDescription: "For over 15 years, EmooHandmade has been creating beautiful handcrafted goods with traditional Egyptian embroidery techniques. Each piece tells a story of cultural heritage and artistic excellence.",
    yearsExperience: "Years Experience",
    featuredCollection: "Featured Collection",
    featuredCollectionDesc: "Discover our most popular handcrafted pieces, each made with love and attention to detail.",
    premiumQuality: "Premium Quality",
    traditionalCraftsmanship: "Traditional Craftsmanship",
    customerTestimonialsDesc: "See what our customers say about our beautiful handcrafted products.",
    testimonial1: "The embroidery work is absolutely stunning! The quality exceeded my expectations and the attention to detail is remarkable.",
    testimonial2: "Beautiful handcrafted products with authentic Egyptian designs. Fast delivery and excellent customer service.",
    specialOffer: "Special Offer",
    limitedTime: "Limited Time",
    discount: "Discount",
    freeShipping: "Free Shipping",
    fastDelivery: "Fast Delivery",
    getQuoteNow: "Get Quote Now",
    
    // Common
    new: "New",
    bestseller: "Bestseller",
    handmade: "Handmade",
    cairoEgypt: "Cairo, Egypt",
    whatsappOrders: "WhatsApp Orders",
  },
  ar: {
    // Navigation
    home: "الرئيسية",
    products: "المنتجات",
    about: "معلومات عنا",
    contact: "اتصل بنا",
    getQuote: "احصل على عرض سعر",
    
    // Hero section
    discoverHandmade: "اكتشف الصناعة",
    elegance: "اليدوية الأنيقة",
    heroDescription: "مجموعة فاخرة من البضائع المصنوعة يدوياً بحب ودقة. من الأكواب المطبوعة إلى ملابس الأطفال المطرزة والأطواق الأنيقة للزفاف.",
    handcraftedItems: "قطعة مصنوعة يدوياً",
    happyCustomers: "عميل سعيد",
    talentedArtisans: "حرفي موهوب",
    shopNow: "تسوق الآن",
    watchOurStory: "شاهد قصتنا",
    
    // Categories
    ourProductCategories: "فئات منتجاتنا",
    categoriesDescription: "اكتشف مجموعتنا المتنوعة من المنتجات المصنوعة يدوياً بحب ودقة",
    printedMugs: "أكواب مطبوعة",
    printedMugsDesc: "تصاميم مخصصة على أكواب سيراميك فاخرة",
    babyClothes: "ملابس أطفال",
    babyClothesDesc: "ملابس مطرزة ناعمة للصغار",
    weddingHoops: "أطواق الزفاف",
    weddingHoopsDesc: "أطواق خشبية أنيقة للمناسبات الخاصة",
    embroideredNecklaces: "قلائد مطرزة",
    embroideredNecklacesDesc: "مجوهرات مصنوعة يدوياً بتطريز معقد",
    embroideredNapkins: "مناديل مطرزة",
    embroideredNapkinsDesc: "أقمشة مائدة مطرزة بجودة احترافية",
    browseCollection: "تصفح المجموعة",
    availableItems: "قطعة متاحة",
    
    // Products
    featuredProducts: "المنتجات المميزة",
    featuredProductsDesc: "اكتشف مجموعتنا الفاخرة من القطع المصنوعة يدوياً بحب ودقة من قبل الحرفيين الموهوبين",
    allProducts: "جميع المنتجات",
    priceOnRequest: "السعر عند الطلب",
    twentyPercentOff: "خصم 20% هذا الشهر",
    requestPrice: "طلب السعر",
    reviews: "تقييم",
    loadMoreProducts: "تحميل المزيد من المنتجات",
    
    // WhatsApp integration
    readyToOrder: "جاهز للطلب؟",
    whatsappDescription: "تواصل معنا مباشرة على واتساب للحصول على عروض أسعار فورية وطلبات مخصصة وخدمة شخصية",
    quickQuote: "عرض سعر سريع",
    quickQuoteDesc: "احصل على أسعار فورية لأي منتج. أرسل لنا صورة أو وصف وسنرد خلال دقائق.",
    customOrders: "طلبات مخصصة",
    customOrdersDesc: "تحتاج شيئاً فريداً؟ نحن ننشئ تطريز وطباعة وتصاميم مخصصة حسب مواصفاتك.",
    deliveryInfo: "معلومات التوصيل",
    deliveryInfoDesc: "مقرنا في القاهرة، مصر مع التوصيل على مستوى البلاد. اسأل عن تكاليف الشحن وأوقات التسليم.",
    
    // Calculator
    quickCalculator: "آلة حاسبة سريعة",
    
    // Footer
    luxuryEgyptian: "تطريز مصري فاخر",
    footerDescription: "نصنع منتجات يدوية جميلة بتقنيات التطريز المصري التقليدي. كل قطعة مصنوعة بحب ودقة وأصالة ثقافية.",
    quickLinks: "روابط سريعة",
    contactInfo: "معلومات الاتصال",
    allRightsReserved: "جميع الحقوق محفوظة. | صُنع بـ ❤️ في القاهرة، مصر",
    privacyPolicy: "سياسة الخصوصية",
    termsOfService: "شروط الخدمة",
    shippingInfo: "معلومات الشحن",
    
    // Audio player
    hotelAmbiance: "أجواء الفندق",
    
    // New sections  
    ourStory: "قصتنا",
    ourStoryDescription: "لأكثر من 15 عاماً، تبدع EmooHandmade في صنع منتجات يدوية جميلة بتقنيات التطريز المصري التقليدي. كل قطعة تحكي قصة من التراث الثقافي والتميز الفني.",
    yearsExperience: "سنوات خبرة",
    featuredCollection: "المجموعة المميزة",
    featuredCollectionDesc: "اكتشف قطعنا المصنوعة يدوياً الأكثر شعبية، كل منها مصنوع بحب واهتمام بالتفاصيل.",
    premiumQuality: "جودة فاخرة",
    traditionalCraftsmanship: "الحرفية التقليدية",
    customerTestimonialsDesc: "اطلع على ما يقوله عملاؤنا حول منتجاتنا اليدوية الجميلة.",
    testimonial1: "عمل التطريز رائع تماماً! الجودة فاقت توقعاتي والاهتمام بالتفاصيل لا يُصدق.",
    testimonial2: "منتجات يدوية جميلة بتصاميم مصرية أصيلة. توصيل سريع وخدمة عملاء ممتازة.",
    specialOffer: "عرض خاص",
    limitedTime: "لفترة محدودة",
    discount: "خصم",
    freeShipping: "شحن مجاني",
    fastDelivery: "توصيل سريع",
    getQuoteNow: "احصل على عرض سعر الآن",
    
    // Common
    new: "جديد",
    bestseller: "الأكثر مبيعاً",
    handmade: "صناعة يدوية",
    cairoEgypt: "القاهرة، مصر",
    whatsappOrders: "طلبات واتساب",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  
  const isRTL = language === "ar";
  
  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language, isRTL]);
  
  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, isRTL, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
