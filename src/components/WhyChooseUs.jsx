function WhyChooseUs() {
  const features = [
    {
      title: "Fast Delivery",
      description: "Get your products delivered quickly and safely."
    },
    {
      title: "Secure Payments",
      description: "100% secure payment methods and transactions."
    },
    {
      title: "Quality Products",
      description: "Only genuine electronics from trusted brands."
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-16">
      <h2 className="text-4xl font-bold text-center mb-12">
        Why Choose Us?
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="p-6 rounded-xl shadow-md text-center"
          >
            <h3 className="text-xl font-semibold mb-4">
              {feature.title}
            </h3>

            <p className="text-gray-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;