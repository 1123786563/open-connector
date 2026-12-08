import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Humor API",
  description: "笑话、表情包与动态 GIF 发现",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "在 https://humorapi.com/console 获取 Humor API 密钥，使用 x-api-key 请求头发送。连接时仅检查密钥非空，实际调用会验证权限并消耗额度。",
    },
  },
};
