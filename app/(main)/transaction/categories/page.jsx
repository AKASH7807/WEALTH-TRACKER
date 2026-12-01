import React from "react";
import { getUserCategories } from "@/actions/categories";
import { CategoriesClient } from "./categories-client";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Manage Categories - Wealth",
  description: "Add, customize, and remove categories for your transactions.",
};

export default async function CategoriesPage() {
  const result = await getUserCategories();

  return (
    <div className="max-w-6xl mx-auto px-0 sm:px-2 py-1 sm:py-4 w-full min-w-0">
      <CategoriesClient
        initialCategories={result.data || []}
        initialHidden={result.hiddenCategories || []}
      />
    </div>
  );
}
