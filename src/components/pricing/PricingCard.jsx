function PricingCard({ plan }) {
  return (
    <div
      className={`p-8 rounded-xl ${
        plan.popular
          ? "border-2 border-white shadow-2xl"
          : "border border-neutral-800"
      } bg-[#0a0a0a] flex flex-col justify-between space-y-6 relative`}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white">{plan.name}</h3>

          {plan.popular && (
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold text-black bg-white rounded">
              POPULAR
            </span>
          )}
        </div>

        <p className="text-xs text-neutral-400">{plan.description}</p>

        <div className="flex items-baseline gap-1 font-mono">
          <span
            className="text-4xl font-bold text-white pricing-value"
            data-monthly={plan.price.monthly}
            data-annual={plan.price.annual}
          >
            {plan.price.monthly}
          </span>

          {plan.priceSuffix && (
            <span className="text-xs text-neutral-500">{plan.priceSuffix}</span>
          )}
        </div>

        <div
          className={`pt-4 border-t ${
            plan.popular ? "border-neutral-800" : "border-neutral-900"
          } space-y-2.5 text-xs ${
            plan.popular ? "text-neutral-200" : "text-neutral-300"
          } font-mono`}
        >
          {plan.features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <img
                src="/assets/icons/check.svg"
                alt=""
                className="w-3.5 h-3.5 invert"
              />

              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <a
        href={plan.buttonLink}
        className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-mono font-medium rounded-lg transition-colors ${
          plan.popular
            ? "text-black bg-white hover:bg-neutral-200"
            : "text-neutral-300 bg-neutral-900 hover:bg-neutral-800 hover:text-white border border-neutral-800"
        }`}
      >
        <span>{plan.buttonText}</span>

        <img
          src="/assets/icons/arrow-right.svg"
          alt=""
          className={`w-3.5 h-3.5 invert ${plan.popular ? "" : "opacity-70"}`}
        />
      </a>
    </div>
  );
}

export default PricingCard;
