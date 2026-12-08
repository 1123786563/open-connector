import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ShowDoc",
  description: "项目文档、目录和附件管理",
  auth: {
    api_key: {
      label: "API 密钥",
      description:
        "打开 ShowDoc 项目设置，选择「开放 API」并复制 api_key 和对应的 api_token。说明：https://www.showdoc.com.cn/openapi",
    },
  },
};
