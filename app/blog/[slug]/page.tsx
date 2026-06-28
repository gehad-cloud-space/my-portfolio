import React from "react";
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { navItems } from "@/data";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export async function generateStaticParams() {
  const posts = getAllPosts();
  
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

const getPostContent = (slug: string) => {
  const folder = path.join(process.cwd(), "content/blog");
  const file = path.join(folder, `${slug}.md`);
  
  if (!fs.existsSync(file)) {
    return null;
  }

  const fileContents = fs.readFileSync(file, "utf8");
  return matter(fileContents);
};

const BlogPost = ({ params }: { params: { slug: string } }) => {
  const post = getPostContent(params.slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-2xl bg-black-100">
        Post not found
      </div>
    );
  }

  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <FloatingNav navItems={navItems} />
      
      <div className="max-w-4xl w-full pt-32 pb-20">
        
        {/* زرار الرجوع اللي كان موجود في الشكل القديم */}
        <div className="mb-8">
          <Link href="/blog" className="text-[#CBACF9] hover:text-white transition flex items-center gap-2 text-sm">
            ← Back to Feed
          </Link>
        </div>

        {/* البوكس الكحلي اللي بيحتوي على المقال (نفس الديزاين القديم) */}
        <div className="relative bg-slate-950/50 border border-white/10 rounded-[2rem] p-6 md:p-12 shadow-[0_0_15px_rgba(203,172,249,0.05)]">
          
          <p className="text-gray-400 text-sm mb-6">
            {post.data.date}
          </p>

          <h1 dir="auto" className="text-2xl md:text-4xl font-bold text-white mb-10 leading-snug">
            {post.data.title}
          </h1>

          {/* 
            هنا ظبطنا كلاسات الـ Markdown (prose) عشان تناسب ستايل موقعك:
            - خلينا الخط الأساسي text-white-200
            - غيرنا شكل الـ Blockquote عشان يبقى زي البوكس اللي كنتي عاملاه (خلفية شفافة، بوردر يمين/شمال)
            - ظبطنا الـ dir="auto" عشان يظبط العربي أو الإنجليزي 
          */}
          <div 
            dir="auto" 
            className="prose prose-invert prose-lg max-w-none text-white-200 
                       prose-headings:text-white prose-headings:font-bold prose-headings:mt-10 
                       prose-a:text-[#CBACF9] prose-strong:text-white
                       prose-blockquote:border-purple-500 prose-blockquote:bg-[#13162D]/50 prose-blockquote:py-1 prose-blockquote:px-5 prose-blockquote:rounded-lg prose-blockquote:not-italic prose-blockquote:text-gray-300 prose-blockquote:text-base prose-blockquote:border-l-1 prose-blockquote:border-r-0
                       rtl:prose-blockquote:border-r-4 rtl:prose-blockquote:border-l-0"
          >
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }: any) {
                  const match = /language-(\w+)/.exec(className || "");
                  return !inline && match ? (
                    <SyntaxHighlighter
                      style={vscDarkPlus}
                      language={match[1]}
                      PreTag="div"
                      className="rounded-xl border border-white/10"
                      {...props}
                    >
                      {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                  ) : (
                    <code className="bg-white/10 px-1 py-0.5 rounded text-sm text-[#CBACF9]" {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
};

export default BlogPost;