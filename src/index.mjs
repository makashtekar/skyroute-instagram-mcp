const DEFAULT_BASE_URL = 'https://api.skyrouteapi.com/v1';

export class SkyRouteClient {
  /**
   * Create a Sky Route Instagram API client.
   * @param {{ apiKey?: string, baseUrl?: string }} [options]
   */
  constructor(options = {}) {
    this.apiKey = options.apiKey || process.env.SKY_ROUTE_API_KEY || '';
    this.baseUrl = (options.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, '');
  }

  async call(endpoint, params = {}) {
    if (!this.apiKey) {
      throw new Error(
        'Missing API key. Pass { apiKey } or set SKY_ROUTE_API_KEY (get 200 free calls at https://skyrouteapi.com/register).'
      );
    }
    const cleanEndpoint = String(endpoint || '').replace(/^\/+/, '');
    const url = new URL(`${this.baseUrl}/${cleanEndpoint}`);
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== '') {
        url.searchParams.set(k, String(v));
      }
    }

    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'X-API-Key': this.apiKey,
        'Accept': 'application/json',
      },
    });

    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = { raw: text };
    }

    if (!res.ok) {
      const msg =
        data?.error?.message ||
        (typeof data?.error === 'string' ? data.error : '') ||
        data?.message ||
        res.statusText ||
        'Request failed';
      const err = new Error(`Sky Route API HTTP ${res.status}: ${msg}`);
      err.status = res.status;
      err.body = data;
      throw err;
    }
    return data;
  }

  getUserId(username) {
    return this.call('get_ig_user_id.php', { username });
  }

  getProfile(username) {
    return this.call('get_ig_user_about.php', { username });
  }

  getPosts(username, maxId) {
    return this.call('get_ig_user_posts.php', { username, max_id: maxId });
  }

  getReels(userId, maxId) {
    return this.call('get_ig_user_reels.php', { user_id: userId, max_id: maxId });
  }

  getStories(userId) {
    return this.call('get_ig_user_stories.php', { user_id: userId });
  }

  getComments(mediaCode, paginationToken) {
    return this.call('get_media_comments.php', { media_code: mediaCode, pagination_token: paginationToken });
  }

  search(query) {
    return this.call('search_ig.php', { search_query: query });
  }

  searchHashtag(hashtag) {
    return this.call('search_hashtag.php', { hashtag });
  }
}
