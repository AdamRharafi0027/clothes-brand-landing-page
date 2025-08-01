

const Footer = () => {
  return (
    <footer id="contact" className="bg-white text-black py-12 px-6 lg:px-24">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
    {/* Brand Info */}
    <div>
      <h2 className="text-2xl font-bold mb-4">YourBrand</h2>
      <p className="text-gray-400">
        Premium hoodies & tees crafted for comfort and style.
      </p>
    </div>

    {/* Navigation */}
    <div>
      <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
      <ul className="space-y-2 text-gray-500">
        <li><a href="#hero" className="hover:text-black">Home</a></li>
        <li><a href="#about" className="hover:text-black">About</a></li>
        <li><a href="#products" className="hover:text-black">Products</a></li>
        <li><a href="#contact" className="hover:text-black">Contact</a></li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
      <ul className="text-gray-500 space-y-2">
        <li>Email: <a href="mailto:contact@yourbrand.com" className="hover:text-black">contact@yourbrand.com</a></li>
        <li>Phone: <a href="tel:+1234567890" className="hover:text-black">+1 234 567 890</a></li>
        <li>Location: Casablanca, Morocco</li>
      </ul>
    </div>
  </div>

  <div className="mt-12 text-center text-gray-500 text-sm">
    &copy; {new Date().getFullYear()} YourBrand. All rights reserved.
  </div>
</footer>

  )
}

export default Footer