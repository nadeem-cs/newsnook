import DOMPurify from "isomorphic-dompurify";

type RichTextProps = {
  html: string | undefined;
  className?: string;
};

export function RichText({ html, className }: RichTextProps) {
  if (!html) return null;
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }}
    />
  );
}
