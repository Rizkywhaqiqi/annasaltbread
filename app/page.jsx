import "./home.css";
import { BRAND, DEFAULT_OUTLET, OUTLETS } from "@/lib/content";
import Image from "next/image";
import BreadCutout from "@/components/bread-cutout";
import OutletMap from "@/components/outlet-map";
import InstagramGallery from "@/components/instagram-gallery";
import Link from "next/link";
import Hero from "@/components/hero";
import CustomerReviews from "@/components/customer-reviews";
import EditorialVideo from "@/components/editorial-video";
import BrandFlower from "@/components/brand-flower";
import { ProductGrid } from "@/components/products";
export const metadata = {
  title: "Ana Salt Bread — Menu dan lokasi outlet",
  description:
    "Artisan salt bread yang renyah dan buttery untuk menemani harimu. Lihat menu, lokasi takeaway, dan cara pesan Ana Salt Bread.",
  alternates: { canonical: "/" },
};
function BrandRibbon() {
  const breads = Array.from({ length: 14 }, (_, index) => index);
  return (
    <div className="brand-ribbon" aria-hidden="true">
      <div className="brand-ribbon-track">
        {[0, 1].map((i) => (
          <div className="brand-ribbon-group" key={i}>
            {breads.map((bread) => (
              <BreadCutout key={bread} index={bread} className="ribbon-bread" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
export default function Page() {
  return (
    <>
      <Hero />
      <BrandRibbon />
      <section className="home-editorial" aria-label="Ana Salt Bread">
        <EditorialVideo />
        <div className="home-editorial-copy" data-reveal>
          <span className="eyebrow home-section-kicker">ARTISAN SALT BREAD · UNTUK MOMEN SEHARI-HARI</span>
          <h2 id="home-editorial-title" className="home-display-title">
            <span>Selalu ada</span>
            <span className="home-display-accent">yang hangat.</span>
          </h2>
          <p className="home-editorial-description">Hari boleh sibuk. Nikmati sejenak roti yang renyah di luar, lembut di dalam, dan kaya rasa mentega.</p>
          <Link href="/menu" className="button dark">
            Jelajahi menu
          </Link>
          <BrandFlower className="editorial-flower" />
        </div>
      </section>
      <section className="home-story" aria-labelledby="home-story-title">
        <figure className="home-story-photo">
          <Image
            src="/images/ana-assortment.webp"
            alt="Pilihan Ana Saltbread dengan topping cokelat, pistachio, keju, dan abon di atas nampan kayu"
            width={1100}
            height={1375}
            sizes="(max-width: 760px) 100vw, 48vw"
          />
          <figcaption>Ana Saltbread</figcaption>
        </figure>
        <div className="home-story-copy" data-reveal>
          <span className="eyebrow">TENTANG ANA SALTBREAD</span>
          <h2 id="home-story-title">Roti hangat.<br /><em>Momen kecil.</em></h2>
          <p>Ana dibuat dengan perhatian pada bahan dan proses panggang. Renyah di luar, lembut di dalam, dengan rasa mentega yang menemani momen kecilmu.</p>
          <div className="home-story-details" aria-label="Karakter saltbread Ana">
            <span>Crispy Outside</span>
            <span>Buttery Inside</span>
          </div>
          <Link href="/tentang" className="button dark">Cerita Ana</Link>
        </div>
      </section>
      <section className="profile-menu section brand-menu">
        <BrandFlower className="menu-flower" />
        <div className="profile-section-heading" data-reveal>
          <div>
            <span className="eyebrow">MENU</span>
            <h2 className="home-menu-title home-display-title"><span>Pilih rasa</span><span className="home-display-accent">favoritmu.</span></h2>
          </div>
          <Link href="/menu" className="text-link">
            Lihat semua menu
          </Link>
        </div>
        <ProductGrid />
      </section>
      <CustomerReviews />
      <section className="home-outlet" aria-labelledby="home-outlet-title">
        <div className="home-outlet-copy" data-reveal>
          <span className="eyebrow">KUNJUNGI ANA</span>
          <h2 id="home-outlet-title" className="home-display-title">
            <span>Mampir ke</span>
            <span className="home-display-accent">Ana, yuk.</span>
            <span>Kami tunggu!</span>
          </h2>
          <p className="home-outlet-intro">Ana hadir di lima cabang. Pilih lokasi terdekat untuk mengambil salt bread favoritmu.</p>
          <div className="home-outlet-address">
            <span className="eyebrow">CABANG</span>
            <address>{OUTLETS.map((o) => o.name).join(" · ")}</address>
          </div>
          <p className="outlet-hours">{BRAND.hours}</p>
          <div className="home-outlet-actions">
            <a
              href={DEFAULT_OUTLET.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="button dark"
            >
              Buka petunjuk arah
            </a>
            <Link href="/kunjungi" className="text-link">
              Semua cabang
            </Link>
          </div>
        </div>
        <OutletMap />
      </section>
      <InstagramGallery />
    </>
  );
}
