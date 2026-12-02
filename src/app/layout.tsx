import type { Metadata } from "next";
import localFont from "next/font/local";
import { Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import Script from "next/script";
import { MotionConfig } from "framer-motion";
import { siteConfig } from "@/config/site";

const pretendard = localFont({
  src: "../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

const notoSerifKR = Noto_Serif_KR({
  weight: ["500", "700"],
  variable: "--font-noto-serif-kr",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "대구 진성 건축사 사무소 | 대구 건축설계 전문",
    template: "%s | 대구 진성 건축사 사무소",
  },
  description: siteConfig.description,
  keywords:
    "대구 건축설계, 대구건축설계, 대구 해체계획서 작성, 대구해체계획서작성, 대구 용도변경, 대구용도변경, 대구 불법건축물 양성화, 대구 불법건축물 양성화 상담, 불법건축물 양성화, 불법건축물 양성화 가능 여부, 대구 건축감리, 대구건축감리, 학교공간혁신, 대구 학교공간혁신, 대구 건축사, 대구 건축사 사무소, 대구 진성, 진성 건축사, 대구 수성구 건축사, 건축사 사무소, 건축물 해체계획서, 석면해체 감리, 주택 설계, 상업 건물 설계, 공공건축 설계, 리모델링",
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "대구 진성 건축사 사무소 | 대구 건축설계 전문",
    description:
      "대구 수성구 20년 경력 진성 건축사 사무소. 주거·상업·공공 건물 설계 및 감리 전문. 053-716-7927",
    url: siteConfig.url,
    siteName: siteConfig.nameWithLocale,
    images: [
      {
        url: siteConfig.defaultOgImage,
        width: 1024,
        height: 585,
        alt: "대구 진성 건축사 사무소 대표 이미지",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "대구 진성 건축사 사무소 | 대구 건축설계 전문",
    description:
      "대구 수성구 20년 경력 진성 건축사 사무소. 주거·상업·공공 건물 설계 및 감리 전문. 053-716-7927",
    images: [siteConfig.defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: "mc5GaM0i98UbohMwoGeC8umG2GGhNcR5tjO5VN9CmP8",
    other: {
      "naver-site-verification": "b8f74214ea0d19776b22e18ef5c5fa36262302ba",
    },
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ArchitectFirm"],
  name: siteConfig.name,
  alternateName: ["대구 진성 건축사 사무소", "대구 진성", "진성 건축사"],
  description:
    "대구 수성구 소재 진성 건축사 사무소. 20년 경력의 전문 건축사가 대구 건축설계, 건축물 해체계획서 작성, 용도변경, 불법건축물 양성화 가능 여부 검토 및 건축감리 서비스를 제공합니다.",
  knowsAbout: [
    "대구 건축설계",
    "건축물 해체계획서 작성",
    "용도변경",
    "대구 불법건축물 양성화 가능 여부 검토",
    "건축감리",
    "석면해체공사 감리",
    "학교공간혁신 설계",
  ],
  image: [
    `${siteConfig.url}${siteConfig.defaultOgImage}`,
    `${siteConfig.url}/brand.webp`,
  ],
  logo: `${siteConfig.url}/brand.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.locality,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.country,
  },
  url: siteConfig.url,
  telephone: siteConfig.phoneIntl,
  faxNumber: `+82-53-326-6698`,
  email: siteConfig.email,
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.lat,
    longitude: siteConfig.geo.lng,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  priceRange: "$$",
  areaServed: {
    "@type": "City",
    name: "대구광역시",
  },
  hasMap: `https://maps.google.com/?q=${siteConfig.geo.lat},${siteConfig.geo.lng}`,
  sameAs: [siteConfig.url],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "건축사 사무소 전문 서비스",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "대구 건축설계",
          description:
            "주거·상업·공공 건물 등 다양한 유형의 종합 건축설계 서비스",
          areaServed: "대구광역시",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "대구 해체계획서 작성",
          description:
            "건축물 해체계획서 작성 및 석면해체공사 감리",
          areaServed: "대구광역시",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "대구 용도변경",
          description:
            "건축물 용도변경 인허가 및 설계 대행 서비스",
          areaServed: "대구광역시",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "대구 불법건축물 양성화 상담",
          description:
            "불법건축물의 양성화 가능 여부를 검토하고 관련 인허가 절차를 상담합니다.",
          areaServed: "대구광역시",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "대구 건축감리",
          description:
            "현장 감리 및 공사 감리, 건축물 정기점검 전문 서비스",
          areaServed: "대구광역시",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "학교공간혁신 설계",
          description:
            "대구·경북 교육청 학교공간혁신 사업 전문, 학습 환경 혁신 설계",
          areaServed: "대구광역시",
        },
      },
    ],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.nameWithLocale,
  url: siteConfig.url,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9VP641HQHK"
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9VP641HQHK');
          `}
        </Script>
        <script
          id="ld-json-localbusiness"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          id="ld-json-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body
        className={`${pretendard.variable} ${notoSerifKR.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <MotionConfig reducedMotion="user">
          <Navbar />
          <div className="flex-1">
            {children}
          </div>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
