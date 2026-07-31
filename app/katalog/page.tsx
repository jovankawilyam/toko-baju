import Image from "next/image";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { formatPrice, products } from "@/lib/products";

export default function CatalogPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold uppercase tracking-widest text-white sm:text-4xl">
            Katalog
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-zinc-400">
            Koleksi terbaru XYZIE INC. Semua produk dikirim dari Indonesia.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden rounded-xl border border-white/10 bg-white/5"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {!product.inStock && (
                  <span className="absolute left-3 top-3 rounded-md bg-red-600 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                    Stock Habis
                  </span>
                )}
              </div>
              <div className="p-5">
                <h2 className="text-lg font-semibold text-white">
                  {product.name}
                </h2>
                <p className="mt-1 text-sm text-zinc-400">
                  {product.description}
                </p>
                <p className="mt-3 text-base font-bold text-white">
                  {formatPrice(product.price)}
                  <span className="ml-2 text-xs font-normal text-zinc-500">
                    exclude shipping
                  </span>
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  {product.sizes.map((size) => (
                    <span
                      key={size}
                      className="rounded-md border border-white/15 px-2.5 py-1"
                    >
                      {size}
                    </span>
                  ))}
                </div>
                <dl className="mt-4 space-y-1 text-sm text-zinc-400">
                  <div className="flex justify-between">
                    <dt className="text-zinc-500">Material</dt>
                    <dd>{product.material}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-zinc-500">Print</dt>
                    <dd>{product.print}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-white/10 bg-white/5 p-8 text-center">
          <h2 className="text-lg font-semibold text-white">
            Ingin pesan produk XYZIE?
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-zinc-400">
            Pesan langsung melalui Instagram DM. Selalu support produk kami —
            terima kasih!
          </p>
          <a
            href="https://www.instagram.com/xyzieinc"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
          >
            Order via Instagram
          </a>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
