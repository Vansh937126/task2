function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-20 flex flex-col md:flex-row items-center justify-between">
      
      <div className="md:w-1/2">
        <h1 className="text-5xl font-bold leading-tight">
          Discover The Latest
          <span className="text-blue-600"> Electronics</span>
        </h1>

        <p className="text-gray-600 mt-6 text-lg">
          Shop smartphones, laptops, headphones,
          smartwatches and accessories at unbeatable prices.
        </p>

        <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          Shop Now
        </button>
      </div>

      <div className="md:w-1/2 flex justify-center mt-10 md:mt-0">
        <img
          src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
          alt="Electronics"
          className="rounded-xl shadow-lg w-full max-w-md"
        />
      </div>
    </section>
  );
}

export default Hero;