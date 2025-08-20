import React from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div 
      className="flex items-center bg-gray-100 rounded-lg p-1"
      data-testid="language-switcher"
    >
      <Button
        size="sm"
        variant={language === "en" ? "default" : "ghost"}
        onClick={() => setLanguage("en")}
        className={`
          px-3 py-1 text-sm font-medium rounded transition-colors
          ${language === "en" 
            ? "bg-white text-etsy-black shadow-sm" 
            : "text-etsy-grey hover:text-etsy-black"
          }
        `}
        data-testid="button-language-en"
      >
        EN
      </Button>
      <Button
        size="sm"
        variant={language === "ar" ? "default" : "ghost"}
        onClick={() => setLanguage("ar")}
        className={`
          px-3 py-1 text-sm font-medium rounded transition-colors
          ${language === "ar" 
            ? "bg-white text-etsy-black shadow-sm" 
            : "text-etsy-grey hover:text-etsy-black"
          }
        `}
        data-testid="button-language-ar"
      >
        AR
      </Button>
    </div>
  );
}
