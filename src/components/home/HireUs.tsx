import CTAButton from "./CTAButton";

const HireUs = () => {
  return (
    <section className="relative px-6 md:px-20 py-32 bg-gradient-to-r from-blue-800 via-blue-900 to-gray-900 text-white overflow-hidden">
      {/* Background Shapes */}
      <div className="absolute inset-0">
        <div className="absolute w-96 h-96 bg-blue-700 rounded-full opacity-30 -top-20 -left-20 animate-pulse-slow"></div>
        <div className="absolute w-72 h-72 bg-blue-600 rounded-full opacity-20 -bottom-16 -right-10 animate-pulse-slow"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Hire Us Virtually
        </h2>
        <p className="text-gray-300 text-lg md:text-xl mb-8">
          Get full digital services without overhead. We handle design,
          marketing, and development—all in one place. Scale your business
          efficiently with expert solutions.
        </p>

        <CTAButton to="/hire-us">
          Get Started
        </CTAButton>
      </div>
    </section>
  );
};
    
export default HireUs;
