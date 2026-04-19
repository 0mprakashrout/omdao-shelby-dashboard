const BASE_URL = "https://api.shelbynet.shelby.xyz/v1";

export async function fetchShelbyData(blobName) {
  try {
    const res = await fetch(`${BASE_URL}/blobs/${blobName}`);
    const text = await res.text(); // 👈 important (not json)
    return text;
  } catch (err) {
    console.error("Shelby fetch error:", err);
    return null;
  }
}