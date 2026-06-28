import fs from "fs";
import path from "path";
import matter from "gray-matter";

export const getAllPosts = () => {
  const folder = path.join(process.cwd(), "content/blog");
  
  if (!fs.existsSync(folder)) {
    return [];
  }

  const files = fs.readdirSync(folder);

  const posts = files
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => {
      const slug = fileName.replace(".md", "");
      const fileContents = fs.readFileSync(path.join(folder, fileName), "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title || "Untitled",
        date: data.date || "",
        description: data.description || "", 
      };
    });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};