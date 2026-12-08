import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "TMDB",
  description: "电影电视资料、演职人员与热门影视信息",
  auth: {
    api_key: {
      label: "API 读取访问令牌",
      placeholder: "eyJhbGciOiJIUzI1NiJ9...",
      description:
        "TMDB API 读取访问令牌，作为 Authorization Bearer 令牌发送。从 TMDB API 设置中创建或复制：https://www.themoviedb.org/settings/api。请使用读取访问令牌，而不是简短的 v3 API 密钥。",
    },
  },
};
