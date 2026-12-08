import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Framejet",
  description: "生成 PNG 与 JPEG 格式的公开网页截图",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "fj_xxx",
      description: "在 https://framejet.dev 创建 API 密钥，通过 X-Api-Key 请求头发送。免费套餐每月提供 200 次截图。",
    },
  },
};
