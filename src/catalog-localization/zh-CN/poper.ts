import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Poper",
  description: "通过网站弹窗收集访客反馈与销售线索",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "POPER_API_KEY",
      description:
        "Poper API 密钥，作为 api_key 表单字段发送。在 Poper 的“设置”->“API 密钥”下创建：https://support.poper.ai/en/articles/10095376-create-api-key。",
    },
  },
};
