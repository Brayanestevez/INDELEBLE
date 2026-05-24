import products from "@/data/products.json";
import ProductCard from "./ProductCard";

export default function ProductList() {
  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
      {products.length > 0 ? (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
          <div className="text-5xl mb-4">💎</div>
          <h3 className="font-['Cormorant_Garamond'] font-light text-2xl tracking-widest text-[#0c2016] mb-2">
            Sin piezas disponibles
          </h3>
          <p className="font-['Cormorant_Garamond'] font-light tracking-wide text-[#0c2016]/60">
            Pronto nuevas colecciones estarán disponibles
          </p>
        </div>
      )}
    </div>
  );
}