import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "SendCloud",
  description: "发送邮件、管理模板并查询账户额度",
  auth: {
    api_key: {
      label: "API_KEY",
      placeholder: "SENDCLOUD_API_KEY",
      description:
        "登录 SendCloud，生成与 API_USER 配对的 API_KEY，并在显示时保存，之后无法再次查看。设置说明：https://www.sendcloud.net/doc/guide/base/#api_key",
    },
  },
};
