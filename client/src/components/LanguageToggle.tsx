import React from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <Button
      onClick={toggleLanguage}
      variant="outline"
      className="px-3 py-2 text-sm font-medium border border-gray-300 hover:bg-gray-50 transition-colors"
      data-testid="button-language-toggle"
    >
      {language === "en" ? "العربية" : "English"}
    </Button>
  );
}