import ProductCard from "./ProductCard";

function FeaturedProducts() {
  const products = [
    {
      title: "iPhone 15",
      price: "79,999",
      image:
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab",
    },
    {
      title: "MacBook Air",
      price: "99,999",
      image:
        "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
    },
    {
      title: "Smart Watch",
      price: "12,999",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      title: "Wireless Headphones",
      price: "8,999",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-16">
      <h2 className="text-4xl font-bold text-center mb-12">
        Featured Products
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            image={product.image}
            title={product.title}
            price={product.price}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;