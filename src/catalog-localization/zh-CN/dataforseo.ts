import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DataForSEO",
  description: "搜索引擎、关键词、外链与电商研究数据",
  auth: {
    custom_credential: {
      fields: {
        login: {
          label: "API 登录名",
          placeholder: "DATAFORSEO_LOGIN",
          description:
            "DataForSEO API 登录名，用作 Basic Auth 用户名。登录后在 API Access 页面找到：https://app.dataforseo.com/api-access。",
        },
        password: {
          label: "API 密码",
          placeholder: "DATAFORSEO_PASSWORD",
          description:
            "DataForSEO API 密码，用作 Basic Auth 密码。登录后在 API Access 页面生成或查看：https://app.dataforseo.com/api-access。",
        },
      },
    },
  },
};
