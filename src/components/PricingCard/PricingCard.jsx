import PricingFeature from "./PricingFeature";

const PricingCard = ({ pricing }) => {
  const { name, price, description, features } = pricing;
  return (
    <div className="flex flex-col  border-2 border-gray-300 bg-amber-600 rounded-2xl p-6 space-y-4 mb-10">
      {/* Card Header */}
      <div>
        <h1 className="text-7xl">{name}</h1>
        <h4 className="text-3xl">{price}</h4>
      </div>
      {/* Card Body */}
      <div className="bg-amber-400 p-4 rounded-2xl space-y-2  ">
        <p>{description}</p>
        {features.map((feature, index) => (
          <PricingFeature key={index} feature={feature} />
        ))}
      </div>
      <button className="btn w-full"> Subscribe </button>
    </div>
  );
};

export default PricingCard;
