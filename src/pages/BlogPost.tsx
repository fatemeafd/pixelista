import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { members } from "../data/members";
import { posts } from "../data/posts";
import NotFound from "./NotFound";
import "./BlogPost.css";

function BlogPost() {
  const { t } = useTranslation();
  const { slug } = useParams();

  const post = posts.find((item) => item.slug === slug);

  if (!post) {

    return (
     <NotFound
      title={t("blogPost.notFoundTitle")}
      text={t("blogPost.notFoundText")}
      backTo="/blog"
      backLabel={t("blogPost.backToBlog")}
      secondaryTo="/"
      secondaryLabel={t("blogPost.backToHome")}
/>
    );
  }

  const author = members.find((member) => member.slug === post.authorSlug);

  const otherPosts = posts.filter((item) => item.slug !== post.slug);

  const wordCount = post.content.trim().split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <main className="blog-post-page">
       <div className="blog-post-breadcrumb">
         <Link to="/blog">{t("blog.title")}</Link>
         <span>›</span>
         <span>{post.title}</span>
      </div>

      <article>
        <h1>{post.title}</h1>

        <div className="blog-post-info">
          {author ? (
            <Link to={`/team/${author.slug}`}>{author.name}</Link>
          ) : (
            <span>{post.authorSlug}</span>
          )}

          <span>{post.date}</span>
           <span>
            {t("blogPost.readingTime", { count: readingTime })}
          </span>
        </div>

        <div className="blog-post-tags">
          {post.tags.map((tag) => (
            <span className="blog-post-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className="blog-post-content">
          {post.content
            .trim()
            .split(/\n\s*\n/)
            .filter((block) => block.trim())
            .map((block, index) => {
              const text = block.trim();

              if (text.startsWith("## ")) {
                return <h2 key={index}>{text.slice(3)}</h2>;
              }

              return <p key={index}>{text}</p>;
            })}
        </div>
      </article>

      <section className="other-posts">
         <h2>{t("blogPost.otherPosts")}</h2>

        <div className="other-posts-list">
          {otherPosts.map((item) => {
            const itemAuthor = members.find(
              (member) => member.slug === item.authorSlug,
            );

            return (
              <Link key={item.slug} to={`/blog/${item.slug}`}>
                {item.title} · {itemAuthor?.name || "نویسنده"}
              </Link>
            );
          })}
        </div>
      </section>

       <Link to="/blog" className="back-to-blog">
          {t("blogPost.backToBlog")}
       </Link>
    </main>
  );
}

export default BlogPost;
