import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "JSONBin.io",
  description: "支持版本管理的 JSON 文档存储",
  auth: {
    api_key: {
      label: "主密钥",
      placeholder: "JSONBIN_MASTER_KEY",
      description:
        "随 X-Master-Key 请求头发送的 JSONBin.io 主密钥。打开您的 JSONBin API 密钥页面查看或创建密钥：https://jsonbin.io/app/api-keys。",
    },
  },
};
