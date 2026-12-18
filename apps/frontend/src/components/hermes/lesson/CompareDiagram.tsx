import { BeforeAfter } from "@/components/shared/diagram";
import CodeBlock from "@/components/shared/CodeBlock";
import Markdown from "@/components/shared/Markdown";
import InlineCode from "./InlineCode";

function CompareSide({ text, lang }: { text: string; lang?: string }) {
  return lang ? (
    <CodeBlock language={lang} code={text} />
  ) : (
    <Markdown>{text}</Markdown>
  );
}

export default function CompareDiagram({
  beforeTitle,
  before,
  beforeLang,
  afterTitle,
  after,
  afterLang,
}: {
  beforeTitle?: string;
  before: string;
  beforeLang?: string;
  afterTitle?: string;
  after: string;
  afterLang?: string;
}) {
  return (
    <BeforeAfter
      beforeTitle={beforeTitle ? <InlineCode text={beforeTitle} /> : undefined}
      afterTitle={afterTitle ? <InlineCode text={afterTitle} /> : undefined}
      before={<CompareSide text={before} lang={beforeLang} />}
      after={<CompareSide text={after} lang={afterLang} />}
    />
  );
}
