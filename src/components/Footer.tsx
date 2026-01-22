const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-brand-blue to-brand-green text-white py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="text-lg">
             © {new Date().getFullYear()} Umbono Eco-Developments. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;