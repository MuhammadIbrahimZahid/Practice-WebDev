export default function Features() {
  return (
    <>
      <section id="features" className="py-16 px-4">
        <h2 className="text-3xl font-semibold text-center">Features</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 shadow-lg rounded-lg">
            <h3 className="text-xl font-semibold">Feature One</h3>
            <p className="mt-4">Description of the first feature.</p>
          </div>
          <div className="bg-white p-6 shadow-lg rounded-lg">
            <h3 className="text-xl font-semibold">Feature Two</h3>
            <p className="mt-4">Description of the second feature.</p>
          </div>
          <div className="bg-white p-6 shadow-lg rounded-lg">
            <h3 className="text-xl font-semibold">Feature Three</h3>
            <p className="mt-4">Description of the third feature.</p>
          </div>
        </div>
      </section>
    </>
  );
}
