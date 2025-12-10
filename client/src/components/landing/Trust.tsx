import imLogo from "@assets/generated_images/minimalist_logo_for_i'm_cafe.png";
import travelersLogo from "@assets/generated_images/logo_for_traveler's_coffee.png";
import mammaMiaLogo from "@assets/generated_images/logo_for_mamma_mia_group.png";
import bahandiLogo from "@assets/generated_images/logo_for_bahandi_burger.png";
import mixueLogo from "@assets/mixue-ice-cream4751.logowik.com_1765363103584.webp";
import lanzhouLogo from "@assets/lanzhou_logo_oldnew_1765363212932.webp";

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
    <section className="py-12 border-b border-gray-200 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 text-center mb-10">
        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
          Нам доверяют более +300 заведений
        </p>
      </div>
      
      <div className="relative w-full">
        {/* Gradient overlays for smooth fade effect */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
        
        <div className="flex animate-scroll w-max gap-16 py-4">
          {/* Tripled list for smoother infinite loop */}
          {[...brands, ...brands, ...brands].map((brand, index) => (
            <div key={`${brand.name}-${index}`} className="flex flex-col items-center gap-4 group cursor-pointer min-w-[120px]">
              <div className="relative w-24 h-24 grayscale group-hover:grayscale-0 transition-all duration-300 flex items-center justify-center opacity-60 group-hover:opacity-100 group-hover:scale-110 bg-gray-50 rounded-2xl p-4 group-hover:bg-white group-hover:shadow-xl">
                <img 
                  src={brand.logo} 
                  alt={brand.name} 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <span className="text-sm font-bold text-gray-400 group-hover:text-[#101828] transition-colors uppercase tracking-wider text-center">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
