import { navItems } from "@/data";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Footer from "@/components/Footer";
import TechnicalSkills from "@/components/technicalSkills";
import RecentProjects from "@/components/RecentProjects";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import Certificates from "@/components/certificates";
import BlogPreview from "@/components/BlogPreview";
import { getAllPosts } from "@/lib/blog";

const Home = () => {
  const recentPosts = getAllPosts().slice(0, 5).map((post) => ({
    quote: post.description,
    title: post.title,
    name: post.date,
    link: `/blog/${post.slug}`
  }));

  return (
    <main className="relative bg-black-100 flex flex-col items-center overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full relative z-10">
        <FloatingNav navItems={navItems} />
        <Hero />
        <About />
        <TechnicalSkills />
        <Certificates />
        <RecentProjects />
        <BlogPreview recentPosts={recentPosts} />
        <Footer />
      </div>
    </main>
  );
};

export default Home;