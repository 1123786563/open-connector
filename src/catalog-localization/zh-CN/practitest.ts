import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "PractiTest",
  description: "软件测试用例管理与测试协作",
  auth: {
    api_key: {
      label: "API 令牌",
      placeholder: "YOUR_PRACTITEST_API_TOKEN",
      description:
        "PractiTest 个人或账户 API 令牌，通过 PTToken 请求头发送。在账户设置或个人设置中创建或查看令牌：https://www.practitest.com/help/automation-integration/api/",
    },
  },
};
