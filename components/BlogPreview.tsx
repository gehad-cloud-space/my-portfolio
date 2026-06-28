import React from "react";
import { InfiniteMovingCards } from "./ui/InfiniteCards";

// الكومبوننت ده مبقاش بيقرأ الفايلات، هو بس بيستقبل الداتا جاهزة ويعرضها
const BlogPreview = ({ recentPosts }: { recentPosts: any[] }) => {
  return (
    <div className="py-20 w-full" id="blog-preview">
      <h1 className="heading">
        Insights from my <span className="text-purple">Blog</span>
      </h1>
      
      <div className="flex flex-col items-center max-w-7xl mx-auto mt-12 relative overflow-hidden">
        <InfiniteMovingCards
          items={recentPosts} 
          direction="right"
          speed="slow"
        />
      </div>
    </div>
  );
};

export default BlogPreview;