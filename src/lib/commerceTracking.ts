type CommerceLead = {
  id: string;
  name: string;
  category: string;
  value?: number;
  source: "product_detail" | "product_card";
};

export const trackCommerceLead = (product: CommerceLead) => {
  const event = {
    event: "merchant_order_lead",
    ecommerce: {
      currency: "INR",
      value: product.value || 0,
      items: [{
        item_id: product.id,
        item_name: product.name,
        item_category: product.category,
        price: product.value || 0,
        quantity: 1,
      }],
    },
    lead_source: product.source,
  };

  const browserWindow = window as Window & { dataLayer?: Record<string, unknown>[] };
  browserWindow.dataLayer ||= [];
  browserWindow.dataLayer.push(event);
};
