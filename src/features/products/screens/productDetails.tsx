import ProductInfo from "../components/productDetails/productInfo";
import { getProductById } from "../server/products.actions";

export default async function ProductDetailsScreen({ productId, }: { productId: string; }) {
  const response = await getProductById({ id: productId });

  if (!response.data) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Product Not Found</h2>
          <p className="text-gray-600">Sorry, we couldn't load this product. Please try again later.</p>
        </div>
      </div>
    );
  }

  return <>
    <ProductInfo product={response.data} />
  </>;
}