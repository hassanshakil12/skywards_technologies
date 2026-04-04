import CTAButton from "./CTAButton";

const ComboOffer = () => {
  return (
    <section className="relative text-center py-32 bg-gradient-to-r to-gray-900 text-white overflow-hidden">
      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Special Combo Offer
        </h2>
        <p className="text-gray-400 line-through text-lg md:text-xl mb-2">
          $2999
        </p>
        <p className="text-5xl md:text-6xl font-extrabold text-blue-400 mb-6 animate-pop">
          $1749
        </p>
        <p className="text-gray-300 mb-8 text-lg md:text-xl">
          Get the complete package with massive savings. Limited time offer!
        </p>

        <CTAButton to="/hire-us">Grab This Offer</CTAButton>
      </div>
    </section>
  );
};

export default ComboOffer;
