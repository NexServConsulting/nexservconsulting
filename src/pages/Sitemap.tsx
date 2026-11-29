import { useEffect } from "react";
import { generateSitemap } from "@/utils/generateSitemap";
import { SITE_URL } from "@/config/site";

const Sitemap = () => {
  useEffect(() => {
    const sitemapXml = generateSitemap(SITE_URL);
    
    // Create a blob with XML content
    const blob = new Blob([sitemapXml], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    
    // Trigger download or display
    const link = document.createElement("a");
    link.href = url;
    link.download = "sitemap.xml";
    
    // Replace current page content with XML
    document.open();
    document.write(`<pre>${sitemapXml.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</pre>`);
    document.close();
    
    // Clean up
    return () => URL.revokeObjectURL(url);
  }, []);

  return null;
};

export default Sitemap;
