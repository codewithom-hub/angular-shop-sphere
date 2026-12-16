export function calculateDiscountedPrice(price: number, discountPercentage: number = 0): number {
  const discountAmount = price * (discountPercentage / 100);
  return Number((price - discountAmount).toFixed(2));
}
