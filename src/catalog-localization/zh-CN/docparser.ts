import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Docparser",
  description: "基于规则的文档解析与结构化字段提取",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "Docparser API 密钥",
      description:
        "Docparser API 密钥，随 api_key 请求头发送。打开解析器，转到“更多 > 集成”，从官方集成设置中复制解析器 API 密钥。",
    },
  },
};
