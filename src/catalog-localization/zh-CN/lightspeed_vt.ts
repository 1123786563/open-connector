import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "LightSpeed VT",
  description: "在线培训课程与学员访问管理",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "YOUR_API_KEY",
      description:
        "LightSpeed VT API 密钥，用作 HTTP Basic 用户名。登录集成面板即可获取：https://lightspeedvt.readme.io/reference/authentication-1",
    },
  },
};
