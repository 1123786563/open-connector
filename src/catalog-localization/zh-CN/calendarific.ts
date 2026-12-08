import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Calendarific",
  description: "各国及地区公共节假日日期与说明",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "CALENDARIFIC_API_KEY",
      description:
        "Calendarific API 密钥，作为 api_key 查询参数传递。从 Calendarific 账户页面获取：https://calendarific.com/api-documentation",
    },
  },
};
