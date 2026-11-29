import { Helmet } from "react-helmet-async";
import { absoluteUrl } from "@/config/site";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  article?: {
    publishedTime?: string;
    author?: string;
    tags?: string[];
  };
}

const SEO = ({
  title,
  description,
  keywords = "data migration, database optimization, Azure SQL, SQL Server, SSIS, data conversion, cloud solutions, NexServ Consulting",
  canonical,
  ogType = "website",
  ogImage = "/og-image.png",
  article,
}: SEOProps) => {
  // Canonical comes from the configured origin, never window.location: otherwise the
  // vercel.app URL, preview URLs and the brand domain would each claim to be canonical.
  const fullCanonical = absoluteUrl(canonical ?? window.location.pathname);
  const ogImageUrl = absoluteUrl(ogImage);
  const fullTitle = title || "NexServ Consulting | Data and design, in sync.";

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={fullCanonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:site_name" content="NexServ Consulting" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullCanonical} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />

      {/* Article specific meta tags */}
      {article && ogType === "article" && (
        <>
          {article.publishedTime && (
            <meta property="article:published_time" content={article.publishedTime} />
          )}
          {article.author && <meta property="article:author" content={article.author} />}
          {article.tags?.map((tag, index) => (
            <meta key={index} property="article:tag" content={tag} />
          ))}
        </>
      )}
    </Helmet>
  );
};

export default SEO;
