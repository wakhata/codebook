import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useTitle } from "../../hooks/useTitle";
// import { useFilter } from "../../context";
import { ProductCard } from "../../components";
import { FilterBar } from "./components/FilterBar";

export const ProductsList = () => {
  // const { productList } = useFilter();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const { search } = useLocation();
  const searchTerm = new URLSearchParams(search).get("q");
  useTitle("Explore eBooks Collection");

  useEffect(() => {
    let isMounted = true;

    async function fetchProducts() {
      try {
        const response = await fetch("http://localhost:8000/products");
        const data = await response.json();
        const normalizedSearchTerm = searchTerm?.trim().toLowerCase();

        const filteredProducts = normalizedSearchTerm
          ? data.filter((product) =>
              product.name.toLowerCase().includes(normalizedSearchTerm)
            )
          : data;

        if (isMounted) {
          setProducts(filteredProducts);
        }
      } catch (error) {
        if (isMounted) {
          setProducts([]);
        }
      }
    }

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [searchTerm]);

  return (
    <main>
      <section className="my-5">
        <div className="my-5 flex justify-between">
          <span className="mb-5 text-2xl font-semibold dark:text-slate-100">
            All eBooks ({products.length})
          </span>
          <span>
            <button
              onClick={() => setIsFilterOpen((prev) => !prev)}
              id="dropdownMenuIconButton"
              data-dropdown-toggle="dropdownDots"
              className="inline-flex items-center rounded-lg bg-gray-100 p-2 text-center text-sm font-medium text-gray-900 hover:bg-gray-200 dark:bg-gray-600 dark:text-white dark:hover:bg-gray-700"
              type="button"
            >
              <svg
                className="h-6 w-6"
                aria-hidden="true"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"></path>
              </svg>
            </button>
          </span>
        </div>

        <div className="flex flex-wrap justify-center lg:flex-row">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {isFilterOpen && <FilterBar setShow={setIsFilterOpen} />}
    </main>
  );
};
