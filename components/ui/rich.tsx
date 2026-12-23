/** 이력서 표기인 {{글|주소}}를 링크로 바꿉니다 */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\{\{.+?\}\})/).map((part, i) => {
        if (!part.startsWith("{{")) return part;
        const [label, href] = part.slice(2, -2).split("|");
        return <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline">{label}</a>;
      })}
    </>
  );
}
