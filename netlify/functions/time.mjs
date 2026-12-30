export default async () => {
  return new Response(
    JSON.stringify({ serverTime: Date.now() }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    }
  );
};
