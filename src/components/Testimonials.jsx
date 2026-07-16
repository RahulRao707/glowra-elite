export default function Testimonials() {
  const reviews = [
    {
      name: "Ali Khan",
      city: "Lahore",
      review:
        "Amazing quality. The acrylic finish exceeded my expectations.",
    },
    {
      name: "Ahmed Raza",
      city: "Islamabad",
      review:
        "Excellent craftsmanship and fast delivery. Highly recommended.",
    },
    {
      name: "Hassan",
      city: "Karachi",
      review:
        "Looks incredible in my gaming room. Worth every rupee.",
    },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-14">
          What Our Customers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 hover:border-yellow-400 transition"
            >
              <p className="text-yellow-400 text-xl">
                ★★★★★
              </p>

              <p className="text-zinc-300 mt-5 leading-7">
                "{review.review}"
              </p>

              <div className="mt-8">
                <h3 className="font-bold text-white">
                  {review.name}
                </h3>

                <p className="text-zinc-500">
                  {review.city}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}