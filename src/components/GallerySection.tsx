import Marquee from "react-fast-marquee";
import pic1 from "@/assets/pic1.jpg";
import pic2 from "@/assets/pic2.jpg";
import pic3 from "@/assets/pic3.jpg";
import pic4 from "@/assets/pic4.jpg";
import pic5 from "@/assets/gerold-hinzen-WoZs8gGyQBY-unsplash.jpg";

const GallerySection = () => {
  const galleryImages = [
    {
      src: pic1,
      title: "Foundation Work",
      description: "Laying a strong foundation for lasting structures.",
    },
    {
      src: pic2,
      title: "Steel Framework",
      description: "Durable steel structures to ensure safety and stability.",
    },
    {
      src: pic3,
      title: "Concrete Pouring",
      description: "Expert concrete pouring for industrial projects.",
    },
    {
      src: pic4,
      title: "Scaffolding Setup",
      description: "Secure and safe scaffolding for multi-level construction.",
    },
    {
      src: pic5,
      title: "Heavy Machinery",
      description: "Using modern equipment to speed up construction.",
    },
  ];

  return (
    <section id="gallery" className="py-16 bg-brand-light">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
          Gallery
        </h2>

        <div className="bg-gray-100 rounded-lg py-12 px-4">
          <Marquee gradient={false} speed={60} pauseOnHover>
            {galleryImages.map((item, index) => (
              <div
                key={index}
                className="mx-6 w-64 flex-shrink-0 text-left"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-48 w-full object-cover rounded-lg shadow-lg mb-4"
                />
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
