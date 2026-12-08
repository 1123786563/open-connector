import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ApiFlash",
  description: "网站页面渲染与网页截图生成",
  auth: {
    api_key: {
      label: "访问密钥",
      placeholder: "af_live_xxx",
      description:
        "作为 access_key 查询参数传递的 ApiFlash 访问密钥。可从您的仪表板创建或复制：https://apiflash.com/dashboard/access_keys",
    },
  },
};
