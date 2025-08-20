import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Minus, Plus } from "lucide-react";
import { useCalculator } from "@/hooks/use-calculator";
import { useLanguage } from "@/contexts/LanguageContext";

export function FloatingCalculator() {
  const { t } = useLanguage();
  const [isMinimized, setIsMinimized] = useState(false);
  const { display, handleButtonClick } = useCalculator();

  const calculatorButtons = [
    ["C", "±", "%", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", "", ".", "="]
  ];

  return (
    <div 
      className="fixed bottom-4 right-4 z-40 bg-white rounded-xl shadow-xl border border-gray-200 p-4 w-64 calculator-widget"
      data-testid="calculator-widget"
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-semibold text-etsy-black">
          {t("quickCalculator")}
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsMinimized(!isMinimized)}
          className="text-etsy-grey hover:text-etsy-orange transition-colors p-1 h-6 w-6"
          data-testid="button-toggle-calculator"
        >
          {isMinimized ? <Plus className="w-4 h-4" /> : <Minus className="w-4 h-4" />}
        </Button>
      </div>

      {!isMinimized && (
        <div className="calculator-body">
          <Input
            type="text"
            value={display}
            readOnly
            className="w-full mb-3 text-right text-lg font-mono calc-display"
            placeholder="0"
            data-testid="input-calculator-display"
          />
          
          <div className="grid grid-cols-4 gap-2">
            {calculatorButtons.map((row, rowIndex) =>
              row.map((button, colIndex) => {
                if (button === "") return <div key={`${rowIndex}-${colIndex}`} />;
                
                const isOperator = ["÷", "×", "-", "+", "="].includes(button);
                const isEqual = button === "=";
                const isZero = button === "0";
                
                return (
                  <Button
                    key={button}
                    onClick={() => handleButtonClick(button)}
                    className={`
                      p-2 rounded text-sm font-semibold transition-colors
                      ${isEqual 
                        ? "bg-royal-gold text-white hover:bg-yellow-600" 
                        : isOperator 
                        ? "bg-etsy-orange text-white hover:bg-orange-600"
                        : ["C", "±", "%"].includes(button)
                        ? "bg-gray-100 hover:bg-gray-200 text-etsy-black"
                        : "bg-white hover:bg-gray-50 text-etsy-black border"
                      }
                      ${isZero ? "col-span-2" : ""}
                    `}
                    data-testid={`button-calc-${button}`}
                  >
                    {button}
                  </Button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
