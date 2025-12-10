export function Trust() {
  const brands = [
    "Choco", "Coffee Point", "Food Hall", "Express Eat", "Burger Time"
  ];

  return (
    <section className="py-12 border-b border-gray-100 bg-gray-50/50">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <p className="text-sm font-medium text-gray-500 mb-8 uppercase tracking-wider">
          300+ заведений используют Smart Restaurant
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand) => (
            <div key={brand} className="text-xl md:text-2xl font-bold font-['Plus_Jakarta_Sans'] text-gray-800">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
