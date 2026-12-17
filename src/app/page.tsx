
export default function Home() {
  return (
    <main className="min-h-screen bg-[#F5EFE5] text-[#38251E]">

    
      {/* Hero section */}
     
{/* Hero section */}
<section
  id="home"
  className="relative flex min-h-[75vh] items-center overflow-hidden bg-cover bg-center bg-no-repeat px-6 py-24 md:px-40"
  style={{
    backgroundImage: "url('/images/herobg.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  {/* Dark overlay */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Hero Content */}
  <div className="relative z-10 mx-auto w-full max-w-6xl">

    <p className="mb-6 text-sm uppercase tracking-[0.3em] text-[#E5C6A9]">
      Good food. Good company. Good moments.
    </p>

    <h2 className="max-w-2xl font-serif text-5xl font-medium leading-tight text-white md:text-7xl">
      Savour Life's
      <br />
      Finest Moments.
    </h2>

    <p className="mt-6 max-w-lg text-lg leading-8 text-white/90">
      Discover good food, warm hospitality and meaningful
      moments at Maas Cafe.
    </p>

    <div className="mt-10 flex flex-wrap gap-4">
      <a
        href="/menu"
        className="rounded-full bg-[#C49A6C] px-8 py-4 text-[#38251E] transition hover:bg-[#E5C6A9]"
      >
        Explore Our Menu
      </a>

      <a
        href="#contact"
        className="rounded-full border border-white px-8 py-4 text-white transition hover:bg-white hover:text-[#38251E]"
      >
        Find Us
      </a>
    </div>

  </div>
</section>

{/* Our Story Section */}
<section
  id="story"
  className="bg-[#777B58] px-6 py-24 text-[#F5EFE5] md:px-12"
>
  <div className="mx-auto max-w-5xl">

    <p className="mb-5 text-sm uppercase tracking-[0.3em] text-[#E5C6A9]">
      A little about us
    </p>

    <h2 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
      More than a place to eat. A place to belong.
    </h2>

    <div className="mt-8 max-w-2xl">
      <p className="text-lg leading-8 text-[#F0E9DC]">
        At Maas Cafe, we believe that good food brings people
        together. We want every visit to feel welcoming,
        comfortable and worth remembering.
      </p>
    </div>

    <a
      href="/about"
      className="mt-10 inline-block rounded-full border border-[#F5EFE5] px-8 py-4 transition-colors hover:bg-[#F5EFE5] hover:text-[#38251E]"
    >
      Discover Our Story
    </a>

  </div>
</section>
        
{/* Featured Menu Section */}
<section
  id="menu"
  className="bg-[#F5EFE5] px-6 py-24 md:px-12"
>
  <div className="mx-auto max-w-6xl">

    <div className="mb-12 text-center">
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#96745D]">
        A taste of Maas
      </p>

      <h2 className="text-4xl font-semibold md:text-6xl">
        Made with love. Served with warmth.
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#79675B]">
        From comforting meals to your favourite coffee,
        there's always something waiting for you.
      </p>
    </div>

    {/* Menu items */}
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

      <div>
        <img
  src="/images/beef-burger.jpg"
  alt="Classic beef burger"
  className="mb-4 aspect-[4/3] w-full rounded-2xl object-cover object-center"
/>
        <h3 className="text-xl font-semibold">Classic Beef Burger</h3>
        <p className="mt-2 text-sm leading-6 text-[#79675B]">
          Juicy beef patty, fresh lettuce and house sauce.
        </p>
        <p className="mt-3 font-semibold">KSh 850</p>
      </div>

      <div>
        <img
  src="/images/chicken-pasta.jpg"
  alt="Creamy chicken pasta"
  className="mb-4 aspect-[4/3] w-full rounded-2xl object-cover object-center"
/>
        <h3 className="text-xl font-semibold">Creamy Chicken Pasta</h3>
        <p className="mt-2 text-sm leading-6 text-[#79675B]">
          Tender chicken in a rich, creamy sauce.
        </p>
        <p className="mt-3 font-semibold">KSh 950</p>
      </div>

      <div>
        <img
  src="/images/chicken-bowl.jpg"
  alt="Classic beef burger"
  className="mb-4 aspect-[4/3] w-full rounded-2xl object-cover object-center"
/>
        <h3 className="text-xl font-semibold">Grilled Chicken Bowl</h3>
        <p className="mt-2 text-sm leading-6 text-[#79675B]">
          Grilled chicken, seasoned rice and fresh vegetables.
        </p>
        <p className="mt-3 font-semibold">KSh 750</p>
      </div>

      <div>
        <img
  src="/images/iced-latte.jpg"
  alt="Classic beef burger"
  className="mb-4 aspect-[4/3] w-full rounded-2xl object-cover object-center"
/>
        <h3 className="text-xl font-semibold">Iced Caramel Latte</h3>
        <p className="mt-2 text-sm leading-6 text-[#79675B]">
          Espresso, chilled milk and caramel.
        </p>
        <p className="mt-3 font-semibold">KSh 450</p>
      </div>

    </div>

    <div className="mt-14 text-center">
      <a
        href="/menu"
        className="inline-block rounded-full bg-[#38251E] px-8 py-4 text-white transition-colors hover:bg-[#674638]"
      >
        View Full Menu
      </a>
    </div>

  </div>
</section>
         
{/* Customer Experience Section */}
<section className="bg-[#EAE1D5] px-6 py-24 md:px-12">
  <div className="mx-auto max-w-6xl">

    {/* Section Heading */}
    <div className="mb-12 text-center">
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#96745D]">
        Made for your moments
      </p>

      <h2 className="text-4xl font-semibold text-[#38251E] md:text-6xl">
        Your table. Your way.
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#79675B]">
        Whether you're joining us, picking up your favourites
        or enjoying a meal at home, there's a place for you at Maas.
      </p>
    </div>

    {/* Experience Cards */}
    <div className="grid gap-8 md:grid-cols-3">

      {/* Dine In */}
      <div>
        <div className="mb-5 aspect-[4/3] overflow-hidden rounded-2xl">
          <img
            src="/images/dine-in.jpg"
            alt="Cozy cafe dining area"
            className="h-full w-full object-cover"
          />
        </div>

        <h3 className="text-2xl font-semibold text-[#38251E]">
          Dine In
        </h3>

        <p className="mt-3 leading-7 text-[#79675B]">
          Slow down, settle in and enjoy good food
          in a warm and welcoming space.
        </p>
      </div>

      {/* Pickup */}
      <div>
        <div className="mb-5 aspect-[4/3] overflow-hidden rounded-2xl">
          <img
            src="/images/pickup.jpg"
            alt="Cafe takeaway order"
            className="h-full w-full object-cover"
          />
        </div>

        <h3 className="text-2xl font-semibold text-[#38251E]">
          Pickup
        </h3>

        <p className="mt-3 leading-7 text-[#79675B]">
          Your favourites, ready when you are.
          Order ahead and collect with ease.
        </p>
      </div>

      {/* Delivery */}
      <div>
        <div className="mb-5 aspect-[4/3] overflow-hidden rounded-2xl">
          <img
            src="/images/delivery.jpg"
            alt="Restaurant food delivery"
            className="h-full w-full object-cover"
          />
        </div>

        <h3 className="text-2xl font-semibold text-[#38251E]">
          Delivery
        </h3>

        <p className="mt-3 leading-7 text-[#79675B]">
          Enjoy the Maas Cafe experience from
          wherever you are.
        </p>
      </div>

    </div>
  </div>
</section>

      
{/* Footer */}
<footer
  id="contact"
  className="bg-[#38251E] px-6 py-16 text-[#F5EFE5] md:px-12"
>
  <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">

    {/* Cafe Information */}
    <div>
      <h2 className="text-3xl font-semibold">Maas Cafe</h2>
      <p className="mt-4 max-w-sm text-sm leading-7 text-[#D8C8B8]">
        A place to pause, enjoy good food and share meaningful moments.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-lg font-semibold">Explore</h3>
      <ul className="mt-4 space-y-3 text-sm text-[#D8C8B8]">
        <li><a href="/" className="transition hover:text-white">Home</a></li>
        <li><a href="/menu" className="transition hover:text-white">Our Menu</a></li>
        <li><a href="/about" className="transition hover:text-white">Our Story</a></li>
        <li><a href="/contact" className="transition hover:text-white">Contact Us</a></li>
      </ul>
    </div>

    {/* Contact */}
    <div>
      <h3 className="text-lg font-semibold">Get in Touch</h3>
      <p className="mt-4 text-sm leading-7 text-[#D8C8B8]">
        We'd love to hear from you.
      </p>
      <p className="mt-3 text-sm text-[#D8C8B8]">
        Follow us on social media.
      </p>
    </div>

  </div>

  {/* Copyright */}
  <div className="mx-auto mt-14 max-w-6xl border-t border-[#79675B] pt-6 text-center text-sm text-[#D8C8B8]">
    © {new Date().getFullYear()} Maas Cafe. All rights reserved.
  </div>
</footer>

    </main>
  );
}
