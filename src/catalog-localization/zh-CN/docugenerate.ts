import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "DocuGenerate",
  description: "模板文档合并与生成文件下载",
  auth: {
    api_key: {
      label: "API 密钥",
      placeholder: "DOCUGENERATE_API_KEY",
      description:
        "DocuGenerate API 密钥，通过 Authorization 请求头发送。可在开发者设置页面创建或查看：https://app.docugenerate.com/settings/developers。",
    },
  },
};
