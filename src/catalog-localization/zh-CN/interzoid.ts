import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Interzoid",
  description: "数据匹配、名称标准化与联系信息补全",
  auth: {
    api_key: {
      label: "API 许可证密钥",
      placeholder: "INTERZOID_LICENSE_KEY",
      description:
        "Interzoid API 许可证密钥，作为 license 查询参数发送。可从 Interzoid API 定价和账户页面注册或查看 API 密钥：https://www.interzoid.com/services/api-pricing",
    },
  },
};
