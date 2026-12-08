import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Basin",
  description: "网站表单提交收集、收件箱与垃圾信息过滤",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "basin_api_key",
      description:
        "Basin 账户 API 密钥，随 Authorization Token 请求头发送。在仪表板的 Basin API 部分查找或重新生成：https://docs.usebasin.com/account-management/api-access/",
    },
  },
};
