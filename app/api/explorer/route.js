export async function GET() {
  try {
    const res = await fetch(
      "https://api.shelbynet.shelby.xyz/v1/events?limit=10"
    );

    const data = await res.json();

    return Response.json(data);
  } catch (err) {
    return Response.json({ error: "Failed to fetch" });
  }
}