import axios from "axios";

const HOST = "youtube-v31.p.rapidapi.com";
const API_KEY = process.env.REACT_APP_RAPID_API_KEY;

const client = axios.create({
  baseURL: `https://${HOST}`,
  timeout: 15000,
  headers: { "X-RapidAPI-Key": API_KEY || "", "X-RapidAPI-Host": HOST },
});

export class ApiError extends Error {
  constructor(kind) {
    super(kind);
    this.name = "ApiError";
    this.kind = kind;
  }
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const errorKind = (status, message) => {
  if (!status) return "offline";
  if (status === 401 || status === 403) return "key-refused";
  if (status === 429) return /per second/i.test(message) ? "busy" : "quota";
  return "server";
};

const requestOnce = async (endpoint, params) => {
  let status;
  let body;
  try {
    ({ status, data: body } = await client.get(`/${endpoint}`, { params }));
  } catch (error) {
    // Offline, axios sets `response` to the bare request, whose status is 0.
    status = error.response?.status;
    throw new ApiError(errorKind(status, error.response?.data?.message || ""));
  }
  if (Array.isArray(body?.items)) return body;

  // YouTube's own errors come back as "200 OK" with the error inside. Its quota
  // is spread over several accounts, so asking again often works.
  const code = body?.error?.code;
  const failure = new ApiError(code === 429 ? "quota" : "server");
  failure.mayPass = code === 429;
  throw failure;
};

const request = async (endpoint, params) => {
  if (!API_KEY) throw new ApiError("key-missing");

  for (let attempt = 1; ; attempt += 1) {
    try {
      return await requestOnce(endpoint, params);
    } catch (error) {
      const worthRetrying = error.kind === "busy" || error.mayPass;
      if (!worthRetrying || attempt === 3) throw error;
      await wait(1100 * attempt + Math.random() * 400);
    }
  }
};

// Answers are kept until the page is reloaded: going back is instant and the
// small daily request limit lasts longer.
const answers = new Map();
const pending = new Map();

export const cacheKey = (endpoint, params) => `${endpoint}?${new URLSearchParams(params)}`;

export const readCache = (key) => answers.get(key);

export const fetchFromAPI = (endpoint, params) => {
  const key = cacheKey(endpoint, params);
  if (answers.has(key)) return Promise.resolve(answers.get(key));
  if (!pending.has(key)) {
    pending.set(
      key,
      request(endpoint, params)
        .then((data) => {
          answers.set(key, data);
          return data;
        })
        .finally(() => pending.delete(key))
    );
  }
  return pending.get(key);
};
