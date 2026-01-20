import { Helmet } from "react-helmet";

interface SEOProps {
  title: string;
  description: string;
  schema?: Record<string, any>;
}

export function SEO({ title, description, schema }: SEOProps) {
  const fullTitle = `${title} | RJ Master Plumbing & Renovators`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
