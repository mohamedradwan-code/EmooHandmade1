import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import type { Product } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";
import { useWhatsApp } from "@/hooks/use-whatsapp";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language, t } = useLanguage();
  const { requestQuote } = useWhatsApp();
  
  const name = language === "ar" ? product.nameAr : product.name;
  const description = language === "ar" ? product.descriptionAr : product.description;

  const handleRequestPrice = () => {
    requestQuote(name);
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < product.rating ? "text-yellow-400 fill-current" : "text-gray-300"
          }`}
        />
      );
    }
    return stars;
  };

  return (
    <Card 
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 card-hover"
      data-testid={`card-product-${product.slug}`}
    >
      <div className="relative">
        <img
          src={product.image}
          alt={name}
          className="w-full h-64 object-cover"
          loading="lazy"
          data-testid={`img-product-${product.slug}`}
        />
        
        {product.discountPercentage && product.discountPercentage > 0 && (
          <Badge 
            className="absolute top-3 left-3 bg-royal-gold text-white px-3 py-1 rounded-full text-sm font-semibold badge-discount"
            data-testid={`badge-discount-${product.slug}`}
          >
            {product.discountPercentage}% {t("twentyPercentOff")}
          </Badge>
        )}
        
        <div className="absolute top-3 right-3 flex flex-col gap-1">
          {product.isNew && (
            <Badge 
              className="bg-etsy-orange text-white px-3 py-1 rounded-full text-sm font-semibold badge-new"
              data-testid={`badge-new-${product.slug}`}
            >
              {t("new")}
            </Badge>
          )}
          {product.isBestseller && (
            <Badge 
              className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold badge-bestseller"
              data-testid={`badge-bestseller-${product.slug}`}
            >
              {t("bestseller")}
            </Badge>
          )}
        </div>
      </div>

      <CardContent className="p-6">
        <div className="text-sm text-etsy-grey font-medium mb-2">
          {/* Category name would go here if we had category data loaded */}
        </div>
        
        <h3 
          className="text-xl font-display font-bold text-etsy-black mb-3"
          data-testid={`text-product-name-${product.slug}`}
        >
          {name}
        </h3>
        
        <div className="flex items-center mb-4">
          <div className="flex mr-2">
            {renderStars()}
          </div>
          <span 
            className="text-sm text-etsy-grey"
            data-testid={`text-review-count-${product.slug}`}
          >
            ({product.reviewCount} {t("reviews")})
          </span>
        </div>
        
        <div className="mb-4">
          <div 
            className="text-2xl font-bold text-etsy-orange"
            data-testid={`text-price-${product.slug}`}
          >
            {t("priceOnRequest")}
          </div>
          {product.discountPercentage && product.discountPercentage > 0 && (
            <div className="text-sm text-etsy-grey">
              + {product.discountPercentage}% {t("twentyPercentOff")}
            </div>
          )}
        </div>
        
        <Button
          onClick={handleRequestPrice}
          className="w-full bg-etsy-orange text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center space-x-2 btn-etsy-primary"
          data-testid={`button-request-price-${product.slug}`}
        >
          <i className="fas fa-quote-left" />
          <span>{t("requestPrice")}</span>
        </Button>
      </CardContent>
    </Card>
  );
}
