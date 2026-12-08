import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Leexi",
  description: "AI 通话转录、会议笔记与摘要",
  auth: {
    api_key: {
      label: "Key Secret",
      placeholder: "LEEXI_KEY_SECRET",
      description:
        "Leexi Key Secret，与 API 密钥 ID 一起用于 HTTP Basic 认证。可在 Leexi 设置 > 公司设置 > API 密钥中生成这两个值：https://app.leexi.ai/settings/api_keys",
    },
  },
};
