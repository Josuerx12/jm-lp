/** Injeta JSON-LD (schema.org) com "<" escapado contra XSS. */
const StructuredData = ({ data }: { data: object }) => (
  <script
    type="application/ld+json"
    // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON estático, com "<" escapado contra XSS
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
);

export default StructuredData;
