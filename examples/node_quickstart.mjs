const API_KEY = process.env.SKY_ROUTE_API_KEY; // sra_live_...
const BASE_URL = 'https://api.skyrouteapi.com/v1';

async function getProfileAbout(username) {
  const url = `${BASE_URL}/get_ig_user_about.php?username=${encodeURIComponent(username)}`;
  const res = await fetch(url, {
    headers: { 'X-API-Key': API_KEY },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  }
  return res.json();
}

const data = await getProfileAbout('nasa');
console.log(data);
