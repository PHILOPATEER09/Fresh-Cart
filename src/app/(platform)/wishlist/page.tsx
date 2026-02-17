import WishlistScreen from "@/features/wishlist/screens/wishlist.screen";
import { getLoggedUserWishlist } from "@/features/wishlist/server/wishlist.actions";

export default async function WishlistPage() {
    const wishlistData = await getLoggedUserWishlist();

    return (
        <>
            <WishlistScreen wishlistData={wishlistData} />
        </>
    );
}