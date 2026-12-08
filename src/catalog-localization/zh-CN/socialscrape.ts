import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SocialScrape",
  description: "通过 SocialScrape 读取社交资料、近期帖子和视频转录。",
  auth: {
    api_key: {
      label: "API Key",
      placeholder: "SOCIALSCRAPE_API_KEY",
      description:
        "Create an account at https://socialscrape.dev/sign-up, then create a key under API keys in the dashboard.",
    },
  },
};
