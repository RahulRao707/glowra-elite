export default function Stats() {
  const stats = [
    {
      number: "1000+",
      title: "Happy Customers",
    },
    {
      number: "Premium",
      title: "Acrylic Quality",
    },
    {
      number: "Pakistan",
      title: "Nationwide Delivery",
    },
    {
      number: "Custom",
      title: "Designs Available",
    },
  ];

  return (
    <section className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-6">

        {stats.map((item) => (
          <div
            key={item.title}
            className="text-center border border-zinc-800 rounded-2xl p-8 hover:border-yellow-400 transition"
          >
            <h2 className="text-4xl font-bold text-yellow-400">
              {item.number}
            </h2>

            <p className="text-zinc-400 mt-3">
              {item.title}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}