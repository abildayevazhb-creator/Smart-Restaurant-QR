import imLogo from "@assets/generated_images/minimalist_logo_for_i'm_cafe.png";
import travelersLogo from "@assets/generated_images/logo_for_traveler's_coffee.png";
import mammaMiaLogo from "@assets/generated_images/logo_for_mamma_mia_group.png";
import bahandiLogo from "@assets/generated_images/logo_for_bahandi_burger.png";

export function Trust() {
  const brands = [
    { name: "i'm", logo: imLogo },
    { name: "Traveler's Coffee", logo: travelersLogo },
    { name: "Mamma Mia Group", logo: mammaMiaLogo },
    { name: "Bahandi", logo: bahandiLogo }
  ];

  return (
    <section className="py-12 border-b border-gray-200 bg-white">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <p className="text-sm font-semibold text-gray-500 mb-8 uppercase tracking-wider">
          300+ заведений используют Smart Restaurant
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {brands.map((brand) => (
            <div key={brand.name} className="group relative w-32 h-20 grayscale hover:grayscale-0 transition-all duration-300 flex items-center justify-center opacity-70 hover:opacity-100 hover:scale-110">
              <img 
                src={brand.logo} 
                alt={brand.name} 
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
