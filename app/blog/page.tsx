import React from "react";
import Link from "next/link";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import Footer from "@/components/Footer";
import { navItems } from "@/data";
import { getAllPosts } from "@/lib/blog";

const BlogFeed = () => {
  // سحبنا كل المقالات من ملفات الـ Markdown
  const posts = getAllPosts();

  return (
    // التعديل السحري هنا: flex و flex-col مع min-h-screen
    <div className="min-h-screen flex flex-col w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2] relative overflow-hidden">
      
      {/* 1. الناف بار (ثابتة فوق) */}
      <FloatingNav navItems={navItems} />

      {/* تأثير الإضاءة الخلفية (Grid + Gradient) */}
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      
      {/* 2. المحتوى الأساسي (واخد flex-grow عشان يملا الفراغ ويزق الفوتر لتحت) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 pt-36 pb-20 flex-grow">
        <h1 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
          My <span className="text-purple">Tech Feed</span>
        </h1>
        
        {/* شبكة المقالات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <div className="bg-black-200/50 backdrop-blur-md p-6 rounded-3xl border border-white/10 shadow-xl hover:border-purple/50 hover:shadow-[0_0_20px_rgba(203,172,249,0.2)] transition-all cursor-pointer h-full flex flex-col">
                <p className="text-purple-300 text-sm mb-3 font-semibold">{post.date}</p>
                
                {/* ضفنا dir="auto" هنا عشان العربي يظبط زي ما اتفقنا */}
                <h2 dir="auto" className="text-xl font-bold text-white mb-4 leading-snug">
                  {post.title}
                </h2>
                
                <p dir="auto" className="text-gray-400 text-sm flex-grow mb-6 leading-relaxed">
                  {post.description}
                </p>
                
                <div className="text-purple text-sm font-semibold flex items-center gap-2 mt-auto">
                  Read More <span className="text-lg">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 3. الفوتر (بقى بياخد الكلام المخصص للبلوج) */}
      <div className="relative z-10 w-full mt-auto">
        <Footer 
          title={
            <>
              Ready to apply these concepts to <span className="text-purple">your</span> cluster?
            </>
          }
          description="Reach out to discuss specialized DevOps and Cloud Native implementations based on these strategies."
        />
      </div>

    </div>
  );
};

export default BlogFeed;