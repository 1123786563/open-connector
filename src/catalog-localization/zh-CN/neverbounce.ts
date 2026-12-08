import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "NeverBounce",
  description: "邮箱地址验证与批量名单核验",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "NEVERBOUNCE_API_KEY",
      description:
        "NeverBounce API 密钥，随 key 查询或表单参数传递。创建自定义集成应用即可获取：https://developers.neverbounce.com/docs/api-getting-started",
    },
  },
};
