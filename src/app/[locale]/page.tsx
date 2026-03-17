import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Truck, Package, ShieldCheck, ChevronRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import Image from "next/image";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

async function getFeaturedProducts(locale: string) {
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
    },
    include: {
      translations: {
        where: { locale },
      },
    },
    take: 4,
    orderBy: {
      createdAt: "desc",
    },
  });

  return products.map((product) => ({
    id: product.id,
    sku: product.sku,
    price: product.price,
    category: product.category,
    images: product.images ? JSON.parse(product.images) : [],
    name: product.translations[0]?.name || product.sku,
  }));
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = useTranslations();
  const featuredProducts = await getFeaturedProducts(locale);

  const features = [
    {
      icon: Truck,
      title: t("features.freeShipping.title"),
      description: t("features.freeShipping.description"),
    },
    {
      icon: Package,
      title: t("features.wideSelection.title"),
      description: t("features.wideSelection.description"),
    },
    {
      icon: ShieldCheck,
      title: t("features.satisfaction.title"),
      description: t("features.satisfaction.description"),
    },
  ];

  const categories = [
    { key: "monoblock", image: "/images/monoblock.jpg" },
    { key: "twoPieces", image: "/images/2pieces.jpg" },
    { key: "threePieces", image: "/images/3pieces.jpg" },
    { key: "carbon", image: "/images/carbon.jpg" },
    { key: "truck", image: "/images/truck.jpg" },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16 sm:py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
              {t("hero.title")}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-3 sm:mb-4">
              {t("hero.subtitle")}
            </p>
            <p className="text-base sm:text-lg text-gray-400 mb-6 sm:mb-8 px-4 sm:px-0">
              {t("hero.description")}
            </p>
            <Link href="/products">
              <Button size="lg" className="text-base sm:text-lg px-6 sm:px-8 w-full sm:w-auto">
                {t("hero.cta")}
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-10 sm:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-md sm:shadow-lg">
                <CardContent className="p-4 sm:p-6 text-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <feature.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold mb-1 sm:mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="py-10 sm:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8 sm:mb-12">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">Featured Products</h2>
                <p className="text-gray-600">Our latest and most popular wheels</p>
              </div>
              <Link href="/products">
                <Button variant="outline" className="hidden sm:flex">
                  View All
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {featuredProducts.map((product) => (
                <Link key={product.id} href={`/products`} className="group">
                  <Card className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow">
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
                          <div className="w-20 h-20 bg-gray-300 rounded-full" />
                        </div>
                      )}
                    </div>
                    <CardContent className="p-3 sm:p-4">
                      <p className="text-xs text-gray-500 mb-1">{product.sku}</p>
                      <h3 className="font-semibold text-sm sm:text-base mb-2 line-clamp-1">{product.name}</h3>
                      <p className="text-base sm:text-lg font-bold">{product.price.toLocaleString()} DKK</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            <div className="mt-6 sm:hidden">
              <Link href="/products">
                <Button variant="outline" className="w-full">
                  View All Products
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Categories Section */}
      <section className="py-10 sm:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">{t("products.title")}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto px-4 sm:px-0">
              Browse our wide selection of premium forged wheels
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {categories.map((category) => (
              <Link
                key={category.key}
                href={`/products?category=${category.key}`}
                className="group"
              >
                <Card className="overflow-hidden border-0 shadow-md sm:shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:scale-[1.02]">
                  <div className="aspect-[16/10] sm:aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                    <div className="text-center p-4 sm:p-8">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-400/50 rounded-full mx-auto mb-3 sm:mb-4" />
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-800">
                        {t(`products.categories.${category.key}`)}
                      </h3>
                    </div>
                  </div>
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        {t("products.viewAll")}
                      </span>
                      <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
            {t("hero.subtitle")}
          </h2>
          <p className="text-gray-400 mb-6 sm:mb-8 max-w-2xl mx-auto px-4 sm:px-0">
            {t("about.description")}
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
              {t("nav.contact")}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
