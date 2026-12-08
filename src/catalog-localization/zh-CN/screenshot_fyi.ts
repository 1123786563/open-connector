import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "screenshot.fyi",
  description: "可配置浏览器显示效果的网页截图",
  auth: {
    api_key: {
      label: "访问密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "screenshot.fyi 访问密钥，作为 accessKey 查询参数附加。在 https://www.screenshot.fyi/register 创建账户，然后从 screenshot.fyi 仪表板复制您的密钥。",
    },
  },
};
