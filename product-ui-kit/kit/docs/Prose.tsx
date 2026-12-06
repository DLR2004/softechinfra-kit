// Long-form type for help pages, guides and API references. Wrap a page's body (written by hand or rendered from
// Markdown) in <Prose>: it styles its direct children (headings, paragraphs, lists, tables, quotes, rules, images) and
// spaces the docs parts between them. Parts inside keep their own styles. <Heading> adds an id and an anchor link, and
// the docs frame lists every h2 and h3 with an id under "On this page".
import { Children, isValidElement, type ReactNode } from "react";
import { Link2 } from "lucide-react";
import { cn } from "../lib/cn";

/** "Book an appointment" → "book-an-appointment" */
export function slugify(text: string) {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** The plain text inside a React node, for ids and labels */
export function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return Children.toArray(node).map(textOf).join("");
}

const flow = [
  // Rhythm: every block 16 px from the last; headings open more room above
  "[&>*+*]:mt-4",
  "[&>h2]:mt-12 [&>h2:first-child]:mt-0 [&>h3]:mt-9 [&>h4]:mt-7",
  "[&>h2+*]:mt-3 [&>h3+*]:mt-2.5 [&>h4+*]:mt-2",
  // Docs parts (Callout, Steps, CodeBlock, Figure…) carry data-docs-block and get a little more room
  "[&>[data-docs-block]]:mt-6 [&>[data-docs-block]+*]:mt-6",
].join(" ");

const type = [
  "text-read leading-[1.65] text-body",
  "[&>h1]:text-[30px] [&>h1]:font-semibold [&>h1]:leading-[1.15] [&>h1]:tracking-[-0.03em] [&>h1]:text-ink",
  "[&>h2]:text-heading [&>h2]:font-semibold [&>h2]:text-ink",
  "[&>h3]:text-lead [&>h3]:font-semibold [&>h3]:text-ink",
  "[&>h4]:text-read [&>h4]:font-semibold [&>h4]:text-ink",
  "[&_strong]:font-semibold [&_strong]:text-ink",
  // Links: the accent's text shade, underlined so they don't rely on colour alone
  "[&_a:not([data-anchor])]:text-accent-text [&_a:not([data-anchor])]:underline [&_a:not([data-anchor])]:decoration-[color-mix(in_srgb,currentColor_35%,transparent)] [&_a:not([data-anchor])]:underline-offset-[3px] [&_a:not([data-anchor]):hover]:decoration-current",
  // Inline code: a translucent wash, so it reads on white, canvas and inside callouts
  "[&_:not(pre)>code:not([data-plain])]:rounded-[6px] [&_:not(pre)>code:not([data-plain])]:bg-[color-mix(in_srgb,var(--sx-ink)_6%,transparent)] [&_:not(pre)>code:not([data-plain])]:px-[0.35em] [&_:not(pre)>code:not([data-plain])]:py-[0.1em] [&_:not(pre)>code:not([data-plain])]:font-mono [&_:not(pre)>code:not([data-plain])]:text-[0.86em] [&_:not(pre)>code:not([data-plain])]:text-ink",
  // Lists
  "[&>ul]:list-disc [&>ol]:list-decimal [&>ul]:pl-5 [&>ol]:pl-5 [&>ul]:marker:text-line-strong [&>ol]:marker:text-muted [&>ol]:marker:[font-variant-numeric:tabular-nums] [&>ul>li+li]:mt-1.5 [&>ol>li+li]:mt-1.5 [&_li>ul]:mt-1.5 [&_li>ul]:list-[circle] [&_li>ul]:pl-5",
  // Quotes, rules, images
  "[&>blockquote]:border-l-2 [&>blockquote]:border-line-strong [&>blockquote]:pl-4 [&>blockquote]:text-body",
  "[&>hr]:my-10 [&>hr]:border-line",
  "[&>img]:rounded-tile [&>img]:ring-1 [&>img]:ring-line [&_p>img]:rounded-tile [&_p>img]:ring-1 [&_p>img]:ring-line",
  // Tables: hairlines, muted headers, numbers in tabular figures
  "[&>table]:w-full [&>table]:border-collapse [&>table]:text-small [&>table_th]:border-b [&>table_th]:border-line-strong [&>table_th]:py-2 [&>table_th]:pr-4 [&>table_th]:text-left [&>table_th]:font-medium [&>table_th]:text-muted [&>table_td]:border-b [&>table_td]:border-line [&>table_td]:py-2.5 [&>table_td]:pr-4 [&>table_td]:align-top [&>table]:[font-variant-numeric:tabular-nums]",
  // Raw <pre> from Markdown; for code with a copy button use <CodeBlock>
  "[&>pre]:overflow-x-auto [&>pre]:rounded-tile [&>pre]:bg-inverse [&>pre]:p-4 [&>pre]:font-mono [&>pre]:text-[13px] [&>pre]:leading-[1.7] [&>pre]:text-white/85",
  // A jump to a heading clears the bars (the page's scroll-padding) with a little room to spare
  "[&>h2]:scroll-mt-6 [&>h3]:scroll-mt-6",
].join(" ");

export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(type, flow, className)}>{children}</div>;
}

/** A heading with an id (from its text unless given) and an anchor link that shows on hover and keyboard focus */
export function Heading({ level = 2, id, toc, className, children }: { level?: 2 | 3 | 4; id?: string; /** A shorter title for "On this page" */ toc?: string; className?: string; children: ReactNode }) {
  const Tag = `h${level}` as "h2" | "h3" | "h4";
  const text = textOf(children);
  const hid = id ?? slugify(text);
  return (
    <Tag id={hid} data-toc-title={toc} className={cn("group/h scroll-mt-6", className)}>
      {children}
      <a
        href={`#${hid}`}
        data-anchor
        aria-label={`Link to “${text}”`}
        className="ml-2 inline-flex translate-y-[-0.06em] align-middle text-muted no-underline opacity-0 transition-opacity duration-200 pointer-coarse:hidden hover:text-accent-text focus-visible:opacity-100 group-hover/h:opacity-100"
      >
        <Link2 size={level === 2 ? 18 : 15} aria-hidden />
      </a>
    </Tag>
  );
}

/** The top of a docs page: where it sits, its title, one line on what it's for, and when it last changed */
export function DocsHeader({ eyebrow, title, lead, meta, chip, className }: { eyebrow?: ReactNode; title: ReactNode; lead?: ReactNode; meta?: ReactNode; chip?: ReactNode; className?: string }) {
  return (
    <header className={cn("mb-8 border-b border-line pb-7", className)}>
      {eyebrow && <p className="text-caption font-medium uppercase tracking-[0.1em] text-accent-text">{eyebrow}</p>}
      <h1 className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[34px]">
        {title}
        {chip}
      </h1>
      {lead && <p className="mt-3 text-lead text-body">{lead}</p>}
      {meta && <p className="num mt-4 text-caption text-muted">{meta}</p>}
    </header>
  );
}
