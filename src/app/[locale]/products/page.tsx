"use client";

import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Filter, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

const mockProducts = [
  { id: "1", sku: "FE0001", name: "Monoblock Sport", category: "monoblock", price: 6749, sizes: "18-22\"" },
  { id: "2", sku: "FE0002", name: "Monoblock Pro", category: "monoblock", price: 7899, sizes: "19-24\"" },
  { id: "3", sku: "FE0003", name: "2-Piece Elite", category: "twoPieces", price: 8999, sizes: "19-26\"" },
  { id: "4", sku: "FE0004", name: "2-Piece Race", category: "twoPieces", price: 9999, sizes: "20-26\"" },
  { id: "5", sku: "FE0005", name: "3-Piece Custom", category: "threePieces", price: 12999, sizes: "20-26\"" },
  { id: "6", sku: "FE0006", name: "Carbon Fiber", category: "carbon", price: 15999, sizes: "19-24\"" },
  { id: "7", sku: "FE0007", name: "Truck Heavy Duty", category: "truck", price: 8999, sizes: "20-26\"" },
  { id: "8", sku: "FE0008", name: "Truck Off-Road", category: "truck", price: 10999, sizes: "22-26\"" },
];

export default function ProductsPage() {
  const t = useTranslations();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = category
    ? mockProducts.filter((p) => p.category === category)
    : mockProducts;

  const categories = [
    { key: "monoblock", label: t("products.categories.monoblock") },
    { key: "twoPieces", label: t("products.categories.twoPieces") },
    { key: "threePieces", label: t("products.categories.threePieces") },
    { key: "carbon", label: t("products.categories.carbon") },
    { key: "truck", label: t("products.categories.truck") },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4">{t("products.title")}</h1>
        
        {/* Mobile Filter Toggle */}
        <div className="flex items-center justify-between sm:hidden mb-4">
          <span className="text-sm text-gray-600">
            {filteredProducts.length} {t("products.title")}
          </span>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2"
          >
            <Filter className="h-4 w-4" />
            {t("products.viewAll")}
          </Button>
        </div>
        
        {/* Category Filter */}
        <div className={`${showFilters ? 'block' : 'hidden'} sm:block`}>
          <div className="flex flex-wrap gap-2">
            <a
              href="/products"
              className={`px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                !category
                  ? "bg-primary text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {t("products.viewAll")}
            </a>
            {categories.map((cat) => (
              <a
                key={cat.key}
                href={`/products?category=${cat.key}`}
                className={`px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  category === cat.key
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="overflow-hidden group border-0 shadow-md hover:shadow-lg transition-shadow">
            <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-gray-300 rounded-full" />
            </div>
            <CardHeader className="p-3 sm:p-4 pb-0 sm:pb-2">
              <p className="text-xs text-gray-500">{product.sku}</p>
              <CardTitle className="text-sm sm:text-base lg:text-lg line-clamp-1">{product.name}</CardTitle>
            </CardHeader>
            <CardContent className="p-3 sm:p-4 pt-2">
              <p className="text-xs sm:text-sm text-gray-600 mb-2">{product.sizes}</p>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <span className="text-base sm:text-lg lg:text-xl font-bold">
                  {product.price.toLocaleString()} DKK
                </span>
                <Button size="sm" variant="outline" className="w-full sm:w-auto h-8 sm:h-9">
                  <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  <span className="text-xs sm:text-sm">{t("products.addToCart")}</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12 sm:py-20">
          <SlidersHorizontal className="h-12 w-12 sm:h-16 sm:w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg sm:text-xl font-semibold text-gray-600 mb-2">
            No products found
          </h3>
          <p className="text-sm text-gray-500">
            Try selecting a different category
          </p>
        </div>
      )}
    </div>
  );
}
