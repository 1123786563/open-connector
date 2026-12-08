import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ByteForms",
  description: "数字表单与结构化提交数据收集",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "byteforms_api_key",
      description:
        "ByteForms API 密钥，随 Authorization 请求头发送，无需 Bearer 前缀。可在账户 > API 密钥中创建：https://dev.forms.bytesuite.io/profile?tab=account&action=new_api_key。",
    },
  },
};
