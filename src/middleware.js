export const onRequest = async (context, next) => {
  const url = new URL(context.request.url);

  if (url.pathname === "/blog/structured-generation-benchmark") {
    return context.redirect("/posts/2024/structured-generation-benchmark", 301);
  }

  // Preserve old blog URLs in the development server too.
  if (url.pathname.startsWith("/blog/") && url.pathname.length > 6) {
    return context.redirect("/posts/" + url.pathname.slice(6), 301);
  }

  // Redirect /blog to /posts
  if (url.pathname === "/blog" || url.pathname === "/blog/") {
    return context.redirect("/posts", 301);
  }

  return next();
};
