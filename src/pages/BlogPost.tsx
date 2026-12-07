import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { members } from "../data/members";
import { posts } from "../data/posts";
import NotFound from "./NotFound";
import "./BlogPost.css";
import { parseBlogContent } from "../utils/parseBlogContent";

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

  const title = t(`blogPosts.${post.slug}.title`, {
    defaultValue: post.title,
  });

  const content = t(`blogPosts.${post.slug}.content`, {
    defaultValue: post.content,
  });

  const date = t(`blogPosts.${post.slug}.date`, {
    defaultValue: post.date,
  });

  const translatedTags = t(`blogPosts.${post.slug}.tags`, {
    returnObjects: true,
  });

  const tags = Array.isArray(translatedTags)
    ? translatedTags
    : Array.isArray(post.tags)
      ? post.tags
      : [];

  const author = members.find((member) => member.slug === post.authorSlug);

  const authorName = author
    ? t(`members.${author.slug}.name`, {
        defaultValue: author.name,
      })
    : post.authorSlug;

  const otherPosts = posts.filter((item) => item.slug !== post.slug);

  const wordCount = content.trim().split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <main className="blog-post-page">
      <div className="blog-post-breadcrumb">
        <Link to="/blog">{t("blog.title")}</Link>
        <span>›</span>
        <span>{title}</span>
      </div>

      <article>
        <h1>{title}</h1>

        <div className="blog-post-info">
          {author ? (
            <Link to={`/team/${author.slug}`}>{authorName}</Link>
          ) : (
            <span>{post.authorSlug}</span>
          )}

          <span>{date}</span>

          <span>{t("blogPost.readingTime", { count: readingTime })}</span>
        </div>

        <div className="blog-post-tags">
          {tags.map((tag) => (
            <span className="blog-post-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className="blog-post-content">
          {parseBlogContent(content).map((block, index) => {
            if (block.type === "heading") {
              return <h2 key={index}>{block.content}</h2>;
            }

            if (block.type === "code") {
              return (
                <pre
                  key={index}
                  className="blog-post-code"
                  dir="ltr"
                  tabIndex={0}
                  aria-label={t("blogPost.codeExample")}
                >
                  <code>{block.content}</code>
                </pre>
              );
            }

            return <p key={index}>{block.content}</p>;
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

            const itemAuthorName = itemAuthor
              ? t(`members.${itemAuthor.slug}.name`, {
                  defaultValue: itemAuthor.name,
                })
              : item.authorSlug;

            const itemTitle = t(`blogPosts.${item.slug}.title`, {
              defaultValue: item.title,
            });

            return (
              <Link key={item.slug} to={`/blog/${item.slug}`}>
                {itemTitle} · {itemAuthorName}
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
