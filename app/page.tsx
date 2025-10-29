import Image from 'next/image'
import Navbar from '@/components/Navbar'

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-20">
        <Image src="/pattern.svg" alt="" fill priority className="object-cover" />
      </div>
      <div className="container-responsive grid lg:grid-cols-2 gap-10 items-center py-16 sm:py-20">
        <div>
          <span className="inline-flex items-center rounded-full bg-brand-50 text-brand-700 px-3 py-1 text-xs font-semibold ring-1 ring-inset ring-brand-200">New drop</span>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Step into comfort, stay for the style.
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Premium sneakers engineered for all-day wear. Designed for men and women, made for movement.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#bestsellers" className="btn-primary">Shop best sellers</a>
            <a href="#categories" className="btn-secondary">Browse categories</a>
          </div>
          <div className="mt-8 flex items-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2"><span className="font-semibold text-gray-900">Free shipping</span> over $75</div>
            <div className="hidden sm:flex items-center gap-2"><span className="font-semibold text-gray-900">30-day</span> free returns</div>
          </div>
        </div>
        <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-square w-full">
          <Image src="/hero-shoes.svg" alt="Featured shoes" fill priority className="object-contain drop-shadow-xl" />
        </div>
      </div>
    </section>
  )
}

function CategoryCard({ title, href, img }: { title: string; href: string; img: string }) {
  return (
    <a href={href} className="group relative overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-gray-100">
      <div className="relative aspect-[16/10]">
        <Image src={img} alt={title} fill className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      <div className="absolute bottom-0 p-5 text-white">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-white/80">Shop the collection</p>
      </div>
    </a>
  )
}

function ProductCard({ title, price, img }: { title: string; price: string; img: string }) {
  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-gray-100">
      <div className="relative aspect-square">
        <Image src={img} alt={title} fill className="object-contain p-6 transition duration-500 group-hover:scale-105" />
      </div>
      <div className="px-5 pb-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="font-semibold leading-tight">{title}</h4>
            <p className="text-sm text-gray-500">Unisex</p>
          </div>
          <div className="text-brand-700 font-semibold">{price}</div>
        </div>
        <button className="btn-secondary mt-4 w-full">Add to cart</button>
      </div>
    </div>
  )
}

function Features() {
  const features = [
    { title: 'CloudFoam Cushioning', desc: 'Feather-light comfort with energy return.' },
    { title: 'BreathEasy Mesh', desc: 'Keeps your feet cool and dry all day.' },
    { title: 'EcoBlend Materials', desc: 'Durable, sustainable uppers and soles.' },
    { title: 'All-Terrain Grip', desc: 'Confident traction on any surface.' },
  ]
  return (
    <section id="about" className="py-16 sm:py-20 bg-gray-50">
      <div className="container-responsive">
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Engineered for everyday performance</h2>
          <p className="mt-3 text-gray-600">Thoughtfully designed features that elevate comfort, durability, and style.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl bg-white p-6 ring-1 ring-gray-100 shadow-sm">
              <div className="h-10 w-10 rounded-lg bg-brand-50 text-brand-700 grid place-items-center font-bold">✓</div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const quotes = [
    {
      quote: 'Hands down the most comfortable sneakers I own. Zero break-in time.',
      author: 'Maya R.',
    },
    {
      quote: 'Great support for my daily walks and they look amazing with everything.',
      author: 'Arjun P.',
    },
    {
      quote: 'Lightweight, breathable, and the grip is fantastic. Highly recommend.',
      author: 'Chris L.',
    },
  ]
  return (
    <section className="py-16 sm:py-20">
      <div className="container-responsive">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Loved by thousands</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {quotes.map((q) => (
            <figure key={q.author} className="rounded-2xl bg-white p-6 ring-1 ring-gray-100 shadow-sm">
              <blockquote className="text-gray-700">“{q.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-gray-500">— {q.author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-responsive">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 to-brand-500 text-white">
          <div className="absolute inset-0 opacity-20">
            <Image src="/pattern.svg" alt="" fill className="object-cover" />
          </div>
          <div className="relative grid gap-8 p-8 sm:p-10 lg:grid-cols-2 lg:p-14">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold">Ready to find your fit?</h3>
              <p className="mt-2 text-white/90">Join our newsletter to get 10% off your first order.</p>
              <form className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md">
                <input type="email" placeholder="Your email" className="w-full rounded-md px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:outline-none" />
                <button className="btn-secondary bg-white text-gray-900 hover:bg-gray-100">Subscribe</button>
              </form>
            </div>
            <div className="relative h-48 lg:h-auto">
              <Image src="/cta-shoes.svg" alt="Newsletter" fill className="object-contain" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-gray-100 py-10 text-sm text-gray-600">
      <div className="container-responsive flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Vibe" width={20} height={20} />
          <span>© {new Date().getFullYear()} Vibe Shoes</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-gray-900">Privacy</a>
          <a href="#" className="hover:text-gray-900">Terms</a>
          <a href="#" className="hover:text-gray-900">Support</a>
        </div>
      </div>
    </footer>
  )
}

export default function HomePage() {
  const categories = [
    { title: 'Men', href: '#men', img: '/cat-men.svg' },
    { title: 'Women', href: '#women', img: '/cat-women.svg' },
    { title: 'Lifestyle', href: '#lifestyle', img: '/cat-lifestyle.svg' },
    { title: 'Running', href: '#running', img: '/cat-running.svg' },
  ]

  const products = [
    { title: 'Vibe Runner Pro', price: '$129', img: 'https://images.unsplash.com/photo-1542293787938-c9e299b88054?q=80&w=1200&auto=format&fit=crop' },
    { title: 'Vibe Street LX', price: '$119', img: 'https://images.unsplash.com/photo-1528701800489-20be3c2ea5fd?q=80&w=1200&auto=format&fit=crop' },
    { title: 'Vibe CloudForm', price: '$139', img: 'https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?q=80&w=1200&auto=format&fit=crop' },
    { title: 'Vibe Aero Knit', price: '$109', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop' },
    { title: 'Vibe Drift Low', price: '$99', img: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=1200&auto=format&fit=crop' },
    { title: 'Vibe Pace Glide', price: '$149', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop' },
  ]

  return (
    <main>
      <Navbar />
      <Hero />

      <section id="categories" className="py-16 sm:py-20">
        <div className="container-responsive">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Shop by category</h2>
              <p className="mt-2 text-gray-600">Find your perfect pair for every occasion.</p>
            </div>
            <a href="#" className="hidden sm:inline text-sm font-semibold text-brand-700 hover:underline">View all</a>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <CategoryCard key={c.title} {...c} />
            ))}
          </div>
        </div>
      </section>

      <section id="bestsellers" className="py-16 sm:py-20 bg-gray-50">
        <div className="container-responsive">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Best sellers</h2>
              <p className="mt-2 text-gray-600">Our community’s most-loved picks this season.</p>
            </div>
            <a href="#" className="hidden sm:inline text-sm font-semibold text-brand-700 hover:underline">Explore more</a>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>

      <Features />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}

