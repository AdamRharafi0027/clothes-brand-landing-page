import ProductCard from "@/components/ProductsCard/ProductsCard";
import prodImage1 from "../../public/assets/images/p1.jpg";
import prodImage2 from "../../public/assets/images/p2.jpg";
import prodImage3 from "../../public/assets/images/p3.jpg";
import prodImage4 from "../../public/assets/images/p4.jpg";
const products = [
  {
    id: 1,
    name: "Black Hoodie",
    price: 249,
    originalPrice: 299,
    rating: 5,
    onSale: true,
    image: prodImage1,
  },
  {
    id: 2,
    name: "White T-shirt",
    price: 120,
    rating: 4.5,
    onSale: false,
    image: prodImage2,
  },
  {
    id: 3,
    name: "White Oversized Hoodie ",
    price: 249,
    originalPrice: 299,
    rating: 5,
    onSale: true,
    image: prodImage3,
  },
  {
    id: 4,
    name: "White T-shirt",
    price: 120,
    rating: 4.5,
    onSale: false,
    image: prodImage4,
  },
  {
    id: 5,
    name: "Black Hoodie",
    price: 249,
    originalPrice: 299,
    rating: 5,
    onSale: true,
    image: prodImage1,
  },
  {
    id: 6,
    name: "White Oversized Hoodie ",
    price: 249,
    originalPrice: 299,
    rating: 5,
    onSale: true,
    image: prodImage3,
  },
];

export default function ProductsPage() {
  return (
    <main id="products" className=" min-h-screen py-16 px-4 mt-30">
      <h1 className="text-6xl font-extrabold text-center mb-40">Products</h1>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          
          <ProductCard  key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
