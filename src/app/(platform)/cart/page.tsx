
import CartScreen from "@/features/cart/screens/cart.screen";
import { getLoggedUserCart } from "@/features/cart/server/cart.actions";

export default async function CartPage() {
  const cartData = await getLoggedUserCart();

  return (
    <>
      <CartScreen cartData={cartData} />
    </>
  );
}