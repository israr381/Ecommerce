import type { Route } from "./+types/products";
import { Navigate, useOutletContext } from "react-router";

import { ProductsPage } from "../components/ProductsPage";

type AuthContext = {
  isLoggedIn: boolean;
  username: string;
  onOpenLogin: () => void;
  onOpenSignup: () => void;
};

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Products | E-commerce" },
    { name: "description", content: "Browse our product catalog" },
  ];
}

export default function Products() {
  const { isLoggedIn } = useOutletContext<AuthContext>();

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <ProductsPage />
    </main>
  );
}
