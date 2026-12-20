export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Fetch the directory internally so the offline cache never stores a Pages 307.
    if (url.pathname === "/Pics2Beads/index.html" &&
        (request.method === "GET" || request.method === "HEAD")) {
      url.pathname = "/Pics2Beads/";
      return env.Assets.fetch(new Request(url.href, request));
    }

    if (url.pathname === "/baidu_verify_codeva-XOZon1D0Q8.html") {
      return new Response("3cfbb4a89a9a5fcf310dcdc33ba554d6", {
        status: 200,
        headers: {
          "Content-Type": "text/plain; charset=UTF-8",
          "Cache-Control": "no-store"
        }
      });
    }

    const response = await env.Assets.fetch(request, { redirect: "manual" });
    // Giscus loads the theme stylesheet from its cross-origin iframe.
    if (/^\/css\/giscus\/(light|dark|dim)\.css$/.test(url.pathname)) {
      const themed = new Response(response.body, response);
      themed.headers.set("Access-Control-Allow-Origin", "*");
      return themed;
    }
    return response;
  }
};
