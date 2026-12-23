import NotFound from "../NotFound/NotFound";
import { getBlogPost } from "./posts";

export default function BlogPost({ slug }) {
  const post = getBlogPost(slug);

  if (!post) {
    return <NotFound />;
  }

  const { Component } = post;
  return <Component />;
}
