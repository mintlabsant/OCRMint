interface LandingFeaturesProps {
  heading: string;
  description: string;

  items: {
    title: string;
    description: string;
  }[];
}

export default function LandingFeatures({
  heading,
  description,
  items
}: LandingFeaturesProps) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">{heading}</h2>
          <p className="mt-4 text-lg text-gray-600">{description}</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <div key={index} className="bg-white p-6 shadow-md rounded-lg">
              <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
              <p className="mt-2 text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}