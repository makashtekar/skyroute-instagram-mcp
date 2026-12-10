import os
import requests

API_KEY = os.environ["SKY_ROUTE_API_KEY"]  # sra_live_...
BASE_URL = "https://api.skyrouteapi.com/v1"


def get_profile_about(username: str) -> dict:
    res = requests.get(
        f"{BASE_URL}/get_ig_user_about.php",
        params={"username": username},
        headers={"X-API-Key": API_KEY},
        timeout=15,
    )
    res.raise_for_status()
    return res.json()


if __name__ == "__main__":
    print(get_profile_about("nasa"))
