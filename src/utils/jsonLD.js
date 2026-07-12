import siteData from "../data/siteData.json";
import { slugify } from "./slugify";

export default function jsonLDGenerator({ type, post, url }) {
  // If the page has CMS data, use it.
  if (type === "post") {
    return `<script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "${url}"
        },
        "headline": "${post.title}",
        "description": "${post.description}",
        "image": "${post.image.src}",
        "author": {
          "@type": "Person",
          "name": "${post.author}",
          "url": "/author/${slugify(post.author)}"
        },
        "datePublished": "${post.date}"
      }
    </script>`;
  }
  return `<script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "${siteData.title}",
        "url": "${url || 'https://vkxautomacao.com.br'}",
        "image": "https://vkxautomacao.com.br/og.png",
        "telephone": "+55-54-3041-0600",
        "email": "vendas@vkxautomacao.com.br",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Av. Rubem Bento Alves, 2612, Universitário",
          "addressLocality": "Caxias do Sul",
          "addressRegion": "RS",
          "postalCode": "95041-028",
          "addressCountry": "BR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": -29.1558238,
          "longitude": -51.1719285
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday"
            ],
            "opens": "07:30",
            "closes": "11:45"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday"
            ],
            "opens": "13:00",
            "closes": "17:30"
          }
        ],
        "sameAs": [
          "https://www.instagram.com/vkxautomacao/",
          "https://facebook.com/vkxautomacao/"
        ]
      }
    </script>`;
}
