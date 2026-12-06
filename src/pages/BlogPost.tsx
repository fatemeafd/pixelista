import { Link, useParams } from "react-router-dom";
import { members } from "../data/members";
import { posts } from "../data/posts";
import NotFound from "./NotFound";
import "./BlogPost.css";
import { parseBlogContent } from "../utils/parseBlogContent";

function BlogPost() {
  const { slug } = useParams();

  const post = posts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <NotFound
        title="مقاله پیدا نشد"
        text="این نوشته وجود ندارد یا آدرسش اشتباه است."
        backTo="/blog"
        backLabel="بازگشت به وبلاگ"
        secondaryTo="/"
        secondaryLabel="بازگشت به خانه"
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
        <Link to="/blog">وبلاگ</Link>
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
          <span>حدود {readingTime} دقیقه مطالعه</span>
        </div>

        <div className="blog-post-tags">
          {post.tags.map((tag) => (
            <span className="blog-post-tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <div className="blog-post-content">
          {parseBlogContent(post.content).map((block, index) => {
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
                  aria-label="نمونه کد"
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
        <h2>نوشته‌های دیگر</h2>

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
        بازگشت به وبلاگ
      </Link>
    </main>
  );
}

export default BlogPost;
