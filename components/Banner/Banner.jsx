

const Banner = () => {
  return (
   <section
  id="banner"
  className="relative bg-black text-white py-20 px-6 lg:px-24 overflow-hidden"
>
  <div className="absolute inset-0 opacity-20">
    <img
      src="/assets/images/banner-bg.jpg" // replace with your banner image path
      alt="Hoodie and T-shirt Banner"
      className="w-full h-full object-cover"
    />
  </div>

  <div className="relative z-10 max-w-4xl mx-auto text-center">
    <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
      Style That Speaks Louder
    </h2>
    <p className="text-lg text-gray-200 mb-8">
      Discover hoodies and tees crafted for comfort and built for confidence.
      Unleash your look with our exclusive drops.
    </p>
    <a
      href="#products"
      className="inline-block px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition"
    >
      Explore Collection
    </a>
  </div>
</section>

  )
}

export default Banner