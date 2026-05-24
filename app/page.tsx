import ProductList from "@/components/home/ProductList";

export default function Home() {
  return (
    <div className="bg-white/50 px-4 py-8 sm:py-12 lg:py-16 lg:px-8 min-h-screen">
      <div className="text-center mx-auto mb-18 space-y-3">
        <h1 className="font-['Cormorant_Garamond'] font-light text-[#0c2016] leading-tight text-4xl tracking-widest text-balance lg:leading-[1.1] xl:text-5xl">
          Piezas que Perduran
        </h1>
        <p className="text-foreground text-base max-w-2xl mx-auto text-balance sm:text-lg font-['Cormorant_Garamond'] font-light tracking-wide">
          Descubre nuestra colección de joyería artesanal — elegancia, distinción
          y craftsmanship en cada pieza.
        </p>
      </div>
      <ProductList />
    </div>
  );
}