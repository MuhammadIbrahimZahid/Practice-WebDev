export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-gray-100 py-16 px-4">
      <h2 className="text-3xl font-semibold text-center">What Our Users Say</h2>
      <div className="mt-8 flex justify-center space-x-8">
        <div className="bg-white p-6 shadow-lg rounded-lg max-w-xs">
          <p className="italic">
            &quot;This is the best service I&apos;ve ever used!&quot;
          </p>
          <p className="mt-4 text-right">- User One</p>
        </div>
        <div className="bg-white p-6 shadow-lg rounded-lg max-w-xs">
          <p className="italic">
            &quot;Absolutely fantastic experience I had.&quot;
          </p>
          <p className="mt-4 text-right">- User Two</p>
        </div>
      </div>
    </section>
  );
}
