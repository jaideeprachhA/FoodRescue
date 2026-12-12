import React from "react";

const HowItWorks = () => {
  const donorSteps = [
    {
      number: "01",
      title: "Create an Account",
      description: "Register on FoodRescue as a food donor."
    },
    {
      number: "02",
      title: "List Food Donations",
      description: "Provide food details, quantity, expiry date and pickup address."
    },
    {
      number: "03",
      title: "Receive Requests",
      description: "NGOs can discover your available food and request donations."
    },
    {
      number: "04",
      title: "Complete Donation",
      description: "Coordinate with the NGO and hand over the donated food."
    }
  ];

  const ngoSteps = [
    {
      number: "01",
      title: "Register as an NGO",
      description: "Create an NGO account on the platform."
    },
    {
      number: "02",
      title: "Explore Donations",
      description: "Browse available food donations from registered donors."
    },
    {
      number: "03",
      title: "Request Food",
      description: "Submit a request for food that meets your requirements."
    },
    {
      number: "04",
      title: "Collect Food",
      description: "Coordinate with the donor and collect the food."
    }
  ];

  const StepCard = ({ step }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold mb-4">
        {step.number}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-3">
        {step.title}
      </h3>
      <p className="text-gray-600 leading-7">
        {step.description}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-green-700 text-white text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold mb-5">
          How FoodRescue Works
        </h1>
        <p className="max-w-2xl mx-auto text-lg">
          A simple process that connects surplus food with
          communities that need it.
        </p>
      </section>

      {/* Donor Steps */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          For Food Donors
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {donorSteps.map((step) => (
            <StepCard key={step.number} step={step} />
          ))}
        </div>
      </section>

      {/* NGO Steps */}
      <section className="bg-green-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
            For NGOs
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ngoSteps.map((step) => (
              <StepCard key={step.number} step={step} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;