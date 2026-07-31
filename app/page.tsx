import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section
          className="relative flex min-h-[80vh] items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: "url(/img/bg-masthead.jpg)" }}
        >
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative z-10 px-4 text-center">
            <h1 className="mx-auto my-0 text-4xl font-bold uppercase tracking-widest text-white sm:text-6xl">
              Everything T-Shirt
            </h1>
            <p className="mx-auto mt-4 mb-6 max-w-xl text-base text-zinc-300 sm:text-lg">
              XYZIE INC menghadirkan kaos lokal dengan bahan premium dan desain
              khas. Selalu dukung produk lokal.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/katalog"
                className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-zinc-200"
              >
                Lihat Katalog
              </Link>
              <a
                href="https://www.instagram.com/xyzieinc"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Instagram
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-zinc-400">
            Tentang XYZIE INC
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-8 text-zinc-300">
            Ini adalah katalog terbaru t-shirt XYZIE INC. Semua hal di sini
            berhubungan dengan XYZIE — dari bahan, desain, hingga kenyamanan
            saat dipakai.
          </p>
          <Image
            src="/img/logoxyzie.jpg"
            alt="Logo XYZIE INC"
            width={160}
            height={160}
            className="mx-auto rounded-full"
          />
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
          <h2 className="mb-8 text-center text-sm font-bold uppercase tracking-[0.3em] text-zinc-400">
            Kenapa XYZIE?
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Cotton Combed 24s",
                text: "Bahan kaos lembut, adem, dan nyaman dipakai seharian.",
              },
              {
                title: "Sablon DTF",
                text: "Hasil sablon tajam dan awet, cocok untuk daily wear.",
              },
              {
                title: "Unisex",
                text: "Tersedia ukuran S, M, L, XL untuk semua kalangan.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/10 bg-white/5 p-6 text-center"
              >
                <h3 className="mb-2 font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-6 text-zinc-400">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
