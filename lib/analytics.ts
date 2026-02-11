
export type KitchenEvent = 
  | "recipe_generated" 
  | "recipe_copied" 
  | "recipe_shared" 
  | "history_cleared" 
  | "chef_bio_viewed";

/**
 * Type-safe analytics stub for May's Kitchen.
 * Ready for GA4 or Mixpanel integration.
 */
export const trackEvent = (eventName: KitchenEvent, properties?: Record<string, any>) => {
  console.log(`[Analytics] Event: ${eventName}`, properties || "");
  // Future: window.gtag('event', eventName, properties);
};
