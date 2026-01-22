import { Card } from "@/components/ui/card";
import constructionWork from "@/assets/construction-work.jpg";

const ServicesSection = () => {
  const services = [
    {
      title: "Foundation & Concrete",
      image: constructionWork,
      description: "Professional foundation laying and concrete work for lasting structures."
    },
    {
      title: "Water-proofing",
      image: constructionWork,
      description: "Complete waterproofing solutions to protect your property."
    },
    {
      title: "Wall Cladding",
      image: constructionWork,
      description: "Modern wall cladding systems for aesthetic and protective finishes."
    },
    {
      title: "Tiling",
      image: constructionWork,
      description: "Expert tiling services for floors, walls, and outdoor spaces."
    }
  ];

  return (
    <section id="services" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
          Our Services
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">
                  {service.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;