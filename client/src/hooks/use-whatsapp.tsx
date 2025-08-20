export function useWhatsApp() {
  const phoneNumber = "+201234567890"; // Replace with actual WhatsApp Business number

  const openWhatsApp = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const requestQuote = (productName?: string) => {
    const message = productName 
      ? `Hello! I'm interested in the ${productName} and would like to request pricing information. Thank you!`
      : "Hello! I'm interested in your handmade products and would like to get a quote.";
    openWhatsApp(message);
  };

  const requestCustomOrder = () => {
    const message = "Hello! I'm interested in placing a custom order. Could you please help me with the details and pricing?";
    openWhatsApp(message);
  };

  const requestDeliveryInfo = () => {
    const message = "Hello! I'd like to know more about delivery options, shipping costs, and delivery times to my location.";
    openWhatsApp(message);
  };

  const openGeneralChat = () => {
    const message = "Hello! I'm interested in your handmade products. Could you please assist me?";
    openWhatsApp(message);
  };

  return {
    requestQuote,
    requestCustomOrder,
    requestDeliveryInfo,
    openGeneralChat,
    openWhatsApp,
  };
}
