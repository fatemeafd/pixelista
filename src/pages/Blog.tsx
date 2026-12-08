import BlogCard from "../components/BlogCard";
import { useTranslation } from "react-i18next";
import { members } from "../data/members";
import { posts } from "../data/posts";
import "./Blog.css";

function Blog() {
  const { t } = useTranslation();
  return (
    <main className="blog-page">
     <h1>{t("blog.title")}</h1>
     <p className="blog-description">{t("blog.description")}</p>
     
      <div className="blog-grid">
        {posts.map((post) => {
          const author = members.find(
            (member) => member.slug === post.authorSlug,
          );

          return <BlogCard key={post.slug} post={post} author={author} />;
        })}
      </div>
    </main>
  );
}

export default Blog;
