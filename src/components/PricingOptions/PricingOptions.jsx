import { use } from "react";
import PricingCard from "../PricingCard/PricingCard";

const PricingOptions = ({ pricingPromise }) => {
  const pricingData = use(pricingPromise);
  console.log("Pricing Data:", pricingData);

  return (
    <div>
      <h2 className="text-5xl">Get Our Membership</h2>
      <div className="grid md:grid-cols-3 grid-cols-1 gap-10 mt-5 items-start">
        {pricingData.map((pricing) => (
          <PricingCard key={pricing.id} pricing={pricing}></PricingCard>
        ))}
      </div>
    </div>
  );
};

export default PricingOptions;
