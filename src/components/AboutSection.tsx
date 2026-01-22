import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import constructionWork from "@/assets/construction-work.jpg";
import pic1 from "@/assets/pic1.jpg"
import pic2 from "@/assets/pic2.jpg"
import pic3 from "@/assets/pic3.jpg"
import pic4 from "@/assets/pic4.jpg"
import pic5 from "@/assets/gerold-hinzen-WoZs8gGyQBY-unsplash.jpg"
import pic6 from "@/assets/jeriden-villegas-VLPUm5wP5Z0-unsplash.jpg"
import { useNavigate } from "react-router-dom";

const AboutSection = () => {
  const navigate = useNavigate();
  const aboutBanners = [
    {
      title: "Foundation & Concrete",
      image: pic1,
      description:
        "Professional foundation laying and concrete work for lasting structures.",
    },
    {
      title: "Water-proofing",
      image: pic2,
      description:
        "Complete waterproofing solutions to protect your property.",
    },
    {
      title: "Wall Cladding",
      image: pic3,
      description:
        "Modern wall cladding systems for aesthetic and protective finishes.",
    },
    {
      title: "Tiling",
      image: pic4,
      description:
        "Expert tiling services for floors, walls, and outdoor spaces.",
    },
      {
      title: "Tiling",
      image: pic5,
      description:
        "Expert tiling services for floors, walls, and outdoor spaces.",
    },
      {
      title: "Tiling",
      image: pic6,
      description:
        "Expert tiling services for floors, walls, and outdoor spaces.",
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-[70vh] w-full"
    >
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 10000,
          disableOnInteraction: false,
        }}
        className="w-full h-[70vh]"
      >
        {aboutBanners.map((about, index) => (
          <SwiperSlide key={index} className="h-full">
            <div className="relative w-full h-full">
              {/* Background Image */}
              <img
                src={about.image}
                alt={about.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40" />
              {/* Text Content */}
              <div className="relative z-10 flex items-end h-full px-6 md:px-12 pb-10">
                <div className="max-w-4xl text-white">
                  <h2 className="text-2xl md:text-4xl font-bold mb-4">
                   Umbono Eco-Developments
                  </h2>
                  <p className="text-1x1 md:text-1xl leading-relaxed">
                    Umbono Eco-Developments is a premium construction and home improvement company committed to sustainability, community empowerment, and cutting-edge design. Our mission is to revolutionize traditional construction by fusing natural aesthetics with high-end, eco-conscious practices while empowering local youth through upskilling and development.
                  </p>
                  <button onClick={() => navigate("/about")} className="bg-gradient-to-r from-brand-blue to-brand-green text-white py-3 px-8 rounded-md mt-6 hover:opacity-90 transition-opacity">
                    Learn more
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default AboutSection;
