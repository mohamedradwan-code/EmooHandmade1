import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Category } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";

interface CategoryCardProps {
  category: Category;
  onBrowse: (categorySlug: string) => void;
}

export function CategoryCard({ category, onBrowse }: CategoryCardProps) {
  const { language, t } = useLanguage();
  
  const name = language === "ar" ? category.nameAr : category.name;
  const description = language === "ar" ? category.descriptionAr : category.description;

  return (
    <Card 
      className="bg-etsy-cream rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 card-hover"
      data-testid={`card-category-${category.slug}`}
    >
      <img
        src={category.image}
        alt={name}
        className="w-full h-64 object-cover"
        loading="lazy"
        data-testid={`img-category-${category.slug}`}
      />
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-2xl font-display font-bold text-etsy-black mb-2">
              {name}
            </h3>
            <p className="text-etsy-grey">{description}</p>
          </div>
          <div className="text-right ml-4">
            <div 
              className="text-2xl font-bold text-etsy-orange"
              data-testid={`text-item-count-${category.slug}`}
            >
              {category.itemCount}+
            </div>
            <div className="text-sm text-etsy-grey">
              {t("availableItems")}
            </div>
          </div>
        </div>
        <Button
          onClick={() => onBrowse(category.slug)}
          className="w-full bg-etsy-orange text-white py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors btn-etsy-primary"
          data-testid={`button-browse-${category.slug}`}
        >
          {t("browseCollection")}
        </Button>
      </CardContent>
    </Card>
  );
}
