/**
 * Determines whether a menu item is veg or non-veg.
 * Returns true if the item is vegetarian, false otherwise.
 * 
 * @param {string} itemName - The name of the dish.
 * @param {string} categoryName - The name of the category the dish belongs to.
 */
export function isVegItem(itemName, categoryName) {
  const catLower = categoryName.toLowerCase();
  
  // 1. Explicit Category Rules
  if (catLower.startsWith("veg") || catLower === "rotis") {
    return true;
  }
  
  if (
    catLower.startsWith("chicken") ||
    catLower.startsWith("mutton") ||
    catLower.includes("fish") ||
    catLower.includes("prawns")
  ) {
    return false;
  }
  
  // 2. Specific Item Name Rules (for mixed categories like "Bagara Ruchulu")
  const nameLower = itemName.toLowerCase();
  
  if (
    nameLower.includes("chicken") ||
    nameLower.includes("mutton") ||
    nameLower.includes("fish") ||
    nameLower.includes("chepala") || // Chepala = Fish in Telugu
    nameLower.includes("prawns") ||
    nameLower.includes("kodi") || // Kodi = Chicken in Telugu
    nameLower.includes("egg")
  ) {
    return false;
  }
  
  if (
    nameLower.includes("veg") ||
    nameLower.includes("paneer") ||
    nameLower.includes("aloo") ||
    nameLower.includes("gobi") ||
    nameLower.includes("mushroom")
  ) {
    return true;
  }
  
  // Default fallback (most other generic things are Veg or non-veg depending on category, but default to true if we made it here)
  return true;
}
