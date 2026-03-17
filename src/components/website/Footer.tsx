"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { localeDirections } from "@/i18n/config";

export function Footer() {
  const t = useTranslations("footer");
  const navT = useTranslations("nav");
  const locale = useLocale();
  const isRTL = localeDirections[locale as keyof typeof localeDirections] === 'rtl';

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 ${isRTL ? 'text-right' : ''}`}>
          {/* Brand */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <h3 className="text-lg sm:text-xl font-bold text-white">Wheel Elite</h3>
            <p className="text-sm text-gray-400">
              {locale === 'zh' && '高端锻造铝合金轮毂专家'}
              {locale === 'en' && 'Premium Forged Aluminum Wheel Specialist'}
              {locale === 'ar' && 'متخصص في عجلات الألومنيوم المطروقة الفاخرة'}
            </p>
            <div className={`flex gap-4 ${isRTL ? 'justify-end' : ''}`}>
              <a href="#" className="hover:text-white transition-colors p-2 bg-gray-800 rounded-full">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="hover:text-white transition-colors p-2 bg-gray-800 rounded-full">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="hover:text-white transition-colors p-2 bg-gray-800 rounded-full">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm uppercase tracking-wider">{t("links.products")}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products?category=monoblock" className="hover:text-white transition-colors block py-1">
                  {navT("products.categories.monoblock")}
                </Link>
              </li>
              <li>
                <Link href="/products?category=twoPieces" className="hover:text-white transition-colors block py-1">
                  {navT("products.categories.twoPieces")}
                </Link>
              </li>
              <li>
                <Link href="/products?category=threePieces" className="hover:text-white transition-colors block py-1">
                  {navT("products.categories.threePieces")}
                </Link>
              </li>
              <li>
                <Link href="/products?category=carbon" className="hover:text-white transition-colors block py-1">
                  {navT("products.categories.carbon")}
                </Link>
              </li>
              <li>
                <Link href="/products?category=truck" className="hover:text-white transition-colors block py-1">
                  {navT("products.categories.truck")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm uppercase tracking-wider">{navT("about")}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors block py-1">
                  {t("links.about")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors block py-1">
                  {t("links.contact")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors block py-1">
                  {t("links.privacy")}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors block py-1">
                  {t("links.terms")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-sm uppercase tracking-wider">{t("newsletter.title")}</h4>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                type="email"
                placeholder={t("newsletter.placeholder")}
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500 h-10"
              />
              <Button variant="secondary" className="whitespace-nowrap h-10">
                {t("newsletter.subscribe")}
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-xs sm:text-sm">
          <p>{t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
