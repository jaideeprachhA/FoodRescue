import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-5">
          About FoodRescue
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-green-50">
          Connecting food donors with NGOs to reduce food waste
          and help communities in need.
        </p>
      </section>

      {/* Introduction */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Who We Are
          </h2>
          <p className="text-gray-600 leading-8">
            FoodRescue is a food donation platform that connects
            individuals, restaurants and food donors with NGOs.
            Our goal is to ensure that surplus food reaches people
            who need it instead of being wasted.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="max-w-6xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-700 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-600 leading-7">
            To reduce food wastage by making food donation simple,
            accessible and efficient while supporting communities
            facing food insecurity.
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold text-green-700 mb-4">
            Our Vision
          </h2>
          <p className="text-gray-600 leading-7">
            A world where surplus food is shared responsibly and
            everyone has access to nutritious meals.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-10">
            Why FoodRescue?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="font-bold text-xl mb-3">Reduce Food Waste</h3>
              <p className="text-gray-600">
                Give surplus food a second chance instead of throwing it away.
              </p>
            </div>

            <div className="p-6">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-bold text-xl mb-3">Build Connections</h3>
              <p className="text-gray-600">
                Bring food donors and NGOs together through one platform.
              </p>
            </div>

            <div className="p-6">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="font-bold text-xl mb-3">Support Communities</h3>
              <p className="text-gray-600">
                Help communities access available food resources.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;