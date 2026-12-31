(function (global) {
  const ALLOWED_TAGS = new Set([
    "p", "br", "em", "i", "strong", "b", "u", "ul", "ol", "li", "table", "thead",
    "tbody", "tr", "th", "td", "sup", "sub", "span", "div", "figure", "figcaption",
    "svg", "g", "path", "circle", "ellipse", "line", "polyline", "polygon", "rect",
    "text", "tspan", "defs", "marker",
  ]);

  function sanitizeHtml(input) {
    if (!input) return "";
    let html = String(input);
    html = html.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");
    html = html.replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "");
    html = html.replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
    html = html.replace(/javascript:/gi, "");
    html = html.replace(/<\/?([a-z0-9-]+)([^>]*)>/gi, (full, tag, attrs) => {
      const name = tag.toLowerCase();
      if (!ALLOWED_TAGS.has(name)) return "";
      if (full.startsWith("</")) return `</${name}>`;
      const safeAttrs = attrs.replace(
        /\s([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)')/g,
        (_m, attr, _q, d, s) => {
          const key = attr.toLowerCase();
          if (key.startsWith("on") || key === "href" || key === "src" || key === "xlink:href") return "";
          const value = d ?? s ?? "";
          if (/javascript:/i.test(value)) return "";
          return ` ${key}="${value.replaceAll('"', "&quot;")}"`;
        },
      );
      return `<${name}${safeAttrs}>`;
    });
    return html;
  }

  global.NorthstarSanitize = { sanitizeHtml };
})(window);
