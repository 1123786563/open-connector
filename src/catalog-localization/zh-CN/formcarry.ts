import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Formcarry",
  description: "网站表单提交收集与表单管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "formcarry_api_key",
      description:
        "随 api_key 请求头发送的 Formcarry API 密钥。请在 Formcarry 仪表板的“集成”页面中复制：https://app.formcarry.com/integrations。",
    },
  },
};
