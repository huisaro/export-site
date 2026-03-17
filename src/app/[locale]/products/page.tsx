"use client";

import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Filter, SlidersHorizontal, Loader2 } from "lucide-react";
import { useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import Image from "next/image";

export default function ProductsPage() {
  const t = useTranslations();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const [showFilters, setShowFilters] = useState(false);
  
  const { products, loading } = useProducts({ category: category || undefined });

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
            {products.length} {t("products.title")}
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

      {/* Loading State */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
        </div>
      ) : (
        <>
          {/* Products Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {products.map((product) => (
              <Card key={product.id} className="overflow-hidden group border-0 shadow-md hover:shadow-lg transition-shadow">
                <div className="aspect-square bg-gray-100 relative overflow-hidden">
                  {product.images?.[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-300 rounded-full" />
                    </div>
                  )}
                  {product.stock === 0 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-medium px-3 py-1 bg-red-500 rounded-full text-sm">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>
                <CardHeader className="p-3 sm:p-4 pb-0 sm:pb-2">
                  <p className="text-xs text-gray-500">{product.sku}</p>
                  <CardTitle className="text-sm sm:text-base lg:text-lg line-clamp-1">{product.name}</CardTitle>
                </CardHeader>
                <CardContent className="p-3 sm:p-4 pt-2">
                  <p className="text-xs sm:text-sm text-gray-600 mb-2">
                    {product.sizes?.join(", ") || "18-26\""}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span className="text-base sm:text-lg lg:text-xl font-bold">
                      {product.price.toLocaleString()} DKK
                    </span>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="w-full sm:w-auto h-8 sm:h-9"
                      disabled={product.stock === 0}
                    >
                      <ShoppingCart className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                      <span className="text-xs sm:text-sm">{t("products.addToCart")}</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {products.length === 0 && (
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
        </>
      )}
    </div>
  );
}
