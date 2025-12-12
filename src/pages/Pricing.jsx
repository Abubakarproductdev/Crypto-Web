import React from "react";
import Navbar from "../components/Navbar";

const Pricing = () => {
  const plans = [
    {
      name: "Analyst",
      description: "For mission-critical analysis work",
      price: "$103.2/mo",
      yearly: "$1,238/yr",
      original: "$1,548",
      save: "Save $310",
      features: [
        "500k call credits/mo",
        "500 rate limit/min",
        "60+ market data endpoints",
        "Exclusive data endpoints",
        "10 years historical data",
        "Priority email support",
      ],
      button: "Subscribe Now",
    },
    {
      name: "Lite",
      description: "Best for growing projects",
      price: "$399.2/mo",
      yearly: "$4,790/yr",
      original: "$5,988",
      save: "Save $1,198",
      recommended: true,
      features: [
        "2m call credits/mo",
        "500 rate limit/min",
        "60+ market data endpoints",
        "Exclusive data endpoints",
        "10 years historical data",
        "Priority email support",
      ],
      button: "Subscribe Now",
    },
    {
      name: "Pro",
      description: "Scale your projects like a pro",
      price: "$799.2/mo",
      yearly: "$9,590/yr",
      original: "$11,988",
      save: "Save $2,398",
      features: [
        "5M call credits/mo",
        "1,000 rate limit/min",
        "60+ market data endpoints",
        "Exclusive data endpoints",
        "10 years historical data",
        "Priority email support",
      ],
      button: "Subscribe Now",
    },
    {
      name: "Enterprise",
      description:
        "Enterprise-grade service, customised based on your needs",
      price: "Inquire for pricing",
      features: [
        "Custom call credits",
        "Custom rate limit/min",
        "70 market data endpoints",
        "Exclusive data endpoints",
        "10 years historical data",
        "Enterprise-plan only endpoints",
        "99.9% uptime SLA",
        "Priority email & slack chat support",
      ],
      button: "Learn More",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white py-12 px-6">
        <Navbar/>
      <div className="max-w-6xl mx-auto pt-16 text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">
          CoinGecko Crypto Data API Plans
        </h1>
        <p className="text-neutral-400">
          From hobbyist to large scale enterprise projects, we’ve got you
          covered with crypto data sourced by the world’s largest independent
          crypto data aggregator.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`relative bg-neutral-900 rounded-xl shadow-lg p-6 flex flex-col ${
              plan.recommended ? "border-2 border-green-500" : "border border-neutral-800"
            }`}
          >
            {plan.recommended && (
              <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500 text-black text-xs font-bold px-3 py-1 rounded-full">
                Recommended
              </span>
            )}
            <h2 className="text-xl font-bold mb-2">{plan.name}</h2>
            <p className="text-neutral-400 mb-4">{plan.description}</p>
            <p className="text-3xl font-bold">{plan.price}</p>
            {plan.yearly && (
              <p className="text-sm text-neutral-400">
                <span className="line-through">{plan.original}</span>{" "}
                {plan.yearly} –{" "}
                <span className="text-green-400">{plan.save}</span>
              </p>
            )}

            <ul className="mt-6 space-y-2 text-sm flex-1">
              {plan.features.map((feature, i) => (
                <li key={i} className="text-neutral-300">
                  ⭐ {feature}
                </li>
              ))}
            </ul>

            <button
              className={`mt-6 w-full py-2 rounded-lg font-semibold transition ${
                plan.recommended
                  ? "bg-green-500 text-black hover:bg-green-400"
                  : "bg-white text-black hover:bg-neutral-200"
              }`}
            >
              {plan.button}
            </button>
          </div>
        ))}
      </div>

      <p className="text-center text-neutral-500 mt-8 text-sm">
        Price are exclusive of taxes. The applicable tax amounts will be shown
        on the checkout page.
      </p>
    </div>
  );
};

export default Pricing;
