// Renders an experience entry's organisation, linking the part named in `link.text` if present.
export default function OrgLine({ org, link }) {
  if (!link || !org.includes(link.text)) return org;
  const [before, after] = org.split(link.text);
  return (
    <>
      {before}
      <a href={link.href} target="_blank" rel="noopener noreferrer" className="link">
        {link.text}
      </a>
      {after}
    </>
  );
}
