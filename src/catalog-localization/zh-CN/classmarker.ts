import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ClassMarker",
  description: "在线测试、参与者分组与考核结果管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CLASSMARKER_API_KEY",
      description:
        "ClassMarker API 密钥，与 API Secret 一起用于生成小写 SHA256 请求签名。请在 ClassMarker 账户的 API 访问部分创建这两个值：https://www.classmarker.com/online-testing/api/developers/",
    },
  },
};
