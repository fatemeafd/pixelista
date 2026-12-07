
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { Member } from "../types/member";
import type { Post } from "../types/post";
import "./BlogCard.css";

type BlogCardProps = {
  post: Post;
  author?: Member;
};

function BlogCard({ post, author }: BlogCardProps) {
  const { t } = useTranslation();

  const title = t(`blogPosts.${post.slug}.title`, {
    defaultValue: post.title,
  });

  const excerpt = t(`blogPosts.${post.slug}.excerpt`, {
    defaultValue: post.excerpt,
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

  const authorName = author
    ? t(`members.${author.slug}.name`, {
        defaultValue: author.name,
      })
    : post.authorSlug;

  return (
    <article className="blog-card">
      <h2>
        <Link to={`/blog/${post.slug}`}>{title}</Link>
      </h2>

      <p className="blog-card-excerpt">{excerpt}</p>

      <div className="blog-card-info">
        {author ? (
          <Link to={`/team/${author.slug}`}>{authorName}</Link>
        ) : (
          <span>{authorName}</span>
        )}

        <span>{date}</span>

        <div className="blog-card-tags">
          {tags.map((tag) => (
            <span className="blog-card-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default BlogCard;
