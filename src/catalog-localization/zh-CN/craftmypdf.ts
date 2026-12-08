import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "CraftMyPDF",
  description: "根据结构化数据与模板生成 PDF 文档",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "craftmypdf_api_key",
      description:
        "CraftMyPDF API 密钥，通过 X-API-KEY 请求头发送。可在 CraftMyPDF 控制台的 API 集成 下获取或重置，详见官方文档：https://craftmypdf.com/docs/index.html。",
    },
  },
};
