import imLogo from "@assets/generated_images/minimalist_logo_for_i'm_cafe.png";
import travelersLogo from "@assets/generated_images/logo_for_traveler's_coffee.png";
import mammaMiaLogo from "@assets/generated_images/logo_for_mamma_mia_group.png";
import bahandiLogo from "@assets/generated_images/logo_for_bahandi_burger.png";
import mixueLogo from "@assets/generated_images/logo_for_mixue_ice_cream_&_tea.png";
import lanzhouLogo from "@assets/generated_images/logo_for_lanzhou_noodle.png";

export function Trust() {
  const brands = [
    { name: "i'm", logo: imLogo },
    { name: "Traveler's Coffee", logo: travelersLogo },
    { name: "Mamma Mia Group", logo: mammaMiaLogo },
    { name: "Bahandi", logo: bahandiLogo },
    { name: "Mixue", logo: mixueLogo },
    { name: "Lanzhou", logo: lanzhouLogo }
  ];

  return (
    <section className="py-12 border-b border-gray-200 bg-white">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <p className="text-sm font-semibold text-gray-500 mb-8 uppercase tracking-wider">
          Нам доверяют более +300 заведений
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
          {brands.map((brand) => (
            <div key={brand.name} className="flex flex-col items-center gap-4 group cursor-pointer">
              <div className="relative w-24 h-24 grayscale group-hover:grayscale-0 transition-all duration-300 flex items-center justify-center opacity-60 group-hover:opacity-100 group-hover:scale-110 bg-gray-50 rounded-2xl p-4 group-hover:bg-white group-hover:shadow-xl">
                <img 
                  src={brand.logo} 
                  alt={brand.name} 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <span className="text-sm font-bold text-gray-400 group-hover:text-[#101828] transition-colors uppercase tracking-wider text-center max-w-[120px]">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
