export default function Reviews() {
  const reviews = [
    {
      name: "Sanju Golkonda",
      review:
        "Amazing sound quality and very friendly service. We will definitely book again for future events.",
    },
    {
      name: "Chottu Naveen Kumar",
      review:
        "Excellent DJ service with professional support and high-quality sound systems.",
    },
    {
      name: "Rangu Sai Charan",
      review:
        "Decoration setup was loved by our family and guests. Great experience overall.",
    },
  ];

  return (
    <section className="py-24 bg-[#FAF7F2]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[3px] text-[#D4AF37] text-sm mb-3">
            Client Reviews
          </p>

          <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-5">
            What Our Clients Say
          </h2>

          <p className="max-w-2xl mx-auto text-gray-600">
            Trusted by families and event organizers across Warangal.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition duration-300"
            >

              <div className="text-[#D4AF37] text-xl mb-5">
                ★★★★★
              </div>

              <p className="text-gray-600 leading-relaxed mb-6">
                "{item.review}"
              </p>

              <div>
                <h4 className="font-semibold text-gray-900">
                  {item.name}
                </h4>

                <p className="text-sm text-gray-500">
                  Verified Customer
                </p>
              </div>

            </div>
          ))}

        </div>

        <div className="text-center mt-12">

          <div className="inline-flex items-center gap-3 bg-white px-6 py-4 rounded-2xl shadow-sm">

            <span className="text-[#D4AF37] text-xl">
              ⭐
            </span>

            <span className="font-medium text-gray-800">
              4.9 Rating • 30+ Google Reviews
            </span>

          </div>

        </div>

      </div>

    </section>
  );
}