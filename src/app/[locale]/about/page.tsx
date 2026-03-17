import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { Award, Users, Globe, Truck } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    title: `${t("title")} - About`,
  };
}

export default function AboutPage() {
  const t = useTranslations();

  const stats = [
    { value: "10+", label: "Years Experience", icon: Award },
    { value: "5000+", label: "Happy Customers", icon: Users },
    { value: "50+", label: "Wheel Designs", icon: Globe },
    { value: "30+", label: "Countries Served", icon: Truck },
  ];

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
          {t("about.title")}
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed">
          {t("about.description")}
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-8 mb-12 sm:mb-20">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="text-center p-4 sm:p-6 lg:p-8 bg-gray-50 rounded-xl sm:rounded-2xl"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <stat.icon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
            </div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary mb-1">
              {stat.value}
            </div>
            <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-20">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 sm:p-8 lg:p-10 rounded-2xl">
          <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
            Premium Quality
          </h3>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Our wheels are crafted from T6061 forged aluminum, ensuring maximum strength 
            and durability while maintaining lightweight performance.
          </p>
        </div>
        <div className="bg-gradient-to-br from-primary to-primary/80 text-white p-6 sm:p-8 lg:p-10 rounded-2xl">
          <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
            Custom Solutions
          </h3>
          <p className="text-white/90 text-sm sm:text-base leading-relaxed">
            From 18 to 26 inches, we offer a wide range of sizes and finishes 
            to perfectly match your vehicle and style preferences.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
          Our Mission
        </h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8">
          At Wheel Elite, we believe that every vehicle deserves the perfect set of wheels. 
          Our mission is to provide automotive enthusiasts with premium forged wheels that 
          combine exceptional performance, stunning aesthetics, and uncompromising quality.
        </p>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
            Forged Aluminum
          </span>
          <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
            T6061 Grade
          </span>
          <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
            18-26 Inches
          </span>
          <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
            Custom Finishes
          </span>
        </div>
      </div>
    </div>
  );
}
