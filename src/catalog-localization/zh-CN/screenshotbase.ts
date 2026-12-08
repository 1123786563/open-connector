import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "screenshotbase",
  description: "网页截图与图片托管交付",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "SCREENSHOTBASE_API_KEY",
      description:
        "screenshotbase API 密钥，随 apikey 请求头发送。在 https://app.screenshotbase.com/register 创建账户，然后从 screenshotbase 仪表板复制密钥。",
    },
  },
};
