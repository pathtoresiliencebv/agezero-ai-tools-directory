interface JsonLdProps {
  data: object | object[];
  id?: string;
}

/**
 * Render one or multiple JSON-LD structured-data payloads as <script> tags.
 * Pass either a single object (e.g. `ld.software(tool)`) or an array of them.
 */
export function JsonLd({ data, id }: JsonLdProps) {
  const payloads = Array.isArray(data) ? data : [data];
  return (
    <>
      {payloads.map((p, i) => (
        <script
          key={id ? `${id}-${i}` : i}
          type="application/ld+json"
          // JSON.stringify is safe for Schema.org payloads (no </script> risk
          // since the content is fully JSON-serializable, no script-breaking
          // sequences appear in our schemas).
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(p).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
