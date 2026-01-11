import ReactMarkdown from "react-markdown";

interface ArticleBodyProps {
    content: string;
}

export function ArticleBody({ content }: ArticleBodyProps) {
    return (
        <article className="prose prose-lg max-w-none font-serif text-black prose-headings:font-serif prose-headings:font-bold prose-p:font-sans prose-p:leading-relaxed prose-p:mb-6 prose-a:text-brand-red prose-a:no-underline hover:prose-a:underline prose-blockquote:border-l-4 prose-blockquote:border-brand-red prose-blockquote:pl-4 prose-blockquote:italic prose-img:w-full prose-img:my-8 prose-img:border prose-img:border-brand-gray-light">
            <ReactMarkdown
                components={{
                    // Custom components if needed, e.g. for images to use Next/Image
                }}
            >
                {content}
            </ReactMarkdown>
        </article>
    );
}
