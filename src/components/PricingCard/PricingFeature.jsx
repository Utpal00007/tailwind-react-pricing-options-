import { CircleCheckBig } from "lucide-react";
const PricingFeature = ({ feature }) => {
  return (
    <div className="flex gap-2 border-2 border-white   rounded-2xl p-2 ">
      {" "}
      <CircleCheckBig className="ml-2"></CircleCheckBig> {feature}
    </div>
  );
};

export default PricingFeature;
