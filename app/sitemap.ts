import { products } from "./data/products";

export default function sitemap() {
  const baseUrl = "http://localhost:3000";

  const productUrls = products.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/brands`,
      lastModified: new Date(),
    },
    ...productUrls,
  ];
}