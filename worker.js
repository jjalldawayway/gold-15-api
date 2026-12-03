
export default {
  async fetch(request, env) {
    const headers = {
      "Access-Control-Allow-Origin":
        "https://jjalldawayway.github.io",
      "Access-Control-Allow-Methods":
        "GET, OPTIONS",
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204, headers
      });
    }

    if (request.method !== "GET") {
      return new Response("Method not allowed", {
        status: 405, headers
      });
    }

    try {
      const response = await fetch(
        "https://external-api.kalshi.com/trade-api/v2/markets?series_ticker=KXGOLD15M&status=open&limit=100"
      );

      return new Response(await response.text(), {
        status: response.status,
        headers
      });
    } catch (error) {
      return new Response(
        JSON.stringify({error: error.message}),
        {status: 502, headers}
      );
    }
  }
};
