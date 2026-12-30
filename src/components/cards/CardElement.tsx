"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ICardElementProps } from "@/types/type";
import UploadedImage from "@/components/ui/UploadedImage";

const PLACEHOLDER_IMAGE = "/carousel-img/image-1.png";

const cardContent = ({ product }: ICardElementProps) => {
  const intro = product.standards || product.category?.title || "";
  const snippet = intro.length > 120 ? intro.slice(0, 120).trim() + "…" : intro;

  return (
    <>
      <div className="relative w-full h-48 sm:h-52 md:h-56 lg:h-60">
        {product.image ? (
          <UploadedImage
            src={product.image}
            alt={product.title}
            fill
            className="rounded-t-xl md:rounded-t-2xl object-cover transform transition-transform duration-700"
          />
        ) : (
          <Image
            src={PLACEHOLDER_IMAGE}
            alt={product.title}
            fill
            className="rounded-t-xl md:rounded-t-2xl object-cover transform transition-transform duration-700"
            sizes="(max-width: 640px) 85vw, (max-width: 768px) 60vw, (max-width: 1024px) 45vw, 33vw"
          />
        )}
        <div className="pointer-events-none absolute inset-0 opacity-0 to-transparent transition-opacity duration-500" />
      </div>
      <div className="flex flex-1 flex-col items-center gap-1.5 p-3 md:gap-2 md:p-4">
        <h2 className="text-center text-sm sm:text-base md:text-lg font-medium text-button transition-colors duration-300">
          {product.title}
        </h2>
        {snippet && (
          <p className="text-center text-xs sm:text-sm font-normal text-button/80 transition-opacity duration-300 group-hover:opacity-90">
            {snippet}
          </p>
        )}
        <span className="relative z-10 mt-auto inline-flex items-center justify-center rounded-md bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-all duration-300 group-hover:scale-105 sm:px-5 sm:py-2 sm:text-sm md:px-6 md:text-base">
          اطلاعات بیشتر
          <ArrowRight className="ml-1.5 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4 text-white transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </>
  );
};

export default function CardElement({ product }: ICardElementProps) {
  const wrapperClass =
    "group cursor-pointer bg-card w-full h-full pb-3 md:pb-4 rounded-xl md:rounded-2xl shrink-0 overflow-hidden min-w-0 relative transition-all duration-500 ease-out hover:shadow-2xl hover:-translate-y-1 md:hover:-translate-y-2 flex flex-col";
  const style = { boxShadow: "3px 5px 10px 4px rgba(0, 0, 0, 0.25)" };

  // لینک به صفحه جزئیات: از id استفاده می‌کنیم. اگه بک‌اند فیلد رو product_id فرستاد، toCamelCase می‌شه productId

  const href = `/products/${product.id}`;

  const content = cardContent({ product });

  return (
    <Link href={href} className={`block ${wrapperClass}`} style={style}>
      {content}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-24 h-24 md:w-32 md:h-32 bg-primary-secondary/30 rounded-full blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-700 pointer-events-none" />
    </Link>
  );
}
