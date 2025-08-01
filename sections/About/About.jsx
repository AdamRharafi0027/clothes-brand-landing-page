



export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 px-6 lg:px-24">
  <div className="max-w-6xl mx-auto text-center">
    <h2 className="text-4xl font-extrabold text-slate-900 mb-6">Who We Are</h2>
    <p className="text-lg text-gray-700 mb-10 leading-relaxed">
      At <span className="font-semibold">[YourBrand]</span>, we’re not just about clothing — we’re about expression. 
      Our mission is to create high-quality, comfortable, and stylish hoodies and tees that let you represent who you are. 
      Whether you're chasing comfort, streetwear aesthetics, or minimalist vibes, we’ve got you covered.
    </p>
    <div className="flex flex-wrap justify-center gap-6">
      <div className="w-full md:w-1/3 text-left">
        <h3 className="text-xl font-semibold text-slate-800 mb-2">🔥 Street Style</h3>
        <p className="text-gray-600">Bold, modern designs inspired by the culture of the streets. Stand out, stay authentic.</p>
      </div>
      <div className="w-full md:w-1/3 text-left">
        <h3 className="text-xl font-semibold text-slate-800 mb-2">🧵 Quality First</h3>
        <p className="text-gray-600">We use premium fabrics that feel great and last long — because you deserve the best.</p>
      </div>
      <div className="w-full md:w-1/3 text-left">
        <h3 className="text-xl font-semibold text-slate-800 mb-2">🌱 Ethical & Sustainable</h3>
        <p className="text-gray-600">Made with care for the planet. We aim to reduce waste and ensure ethical production.</p>
      </div>
    </div>
  </div>
</section>

  );
}
