import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Apache Doris",
  description: "通过只读 SQL 查询和探索 Apache Doris 数据库",
  auth: {
    custom_credential: {
      fields: {
        baseUrl: {
          label: "FE HTTP 地址",
          placeholder: "https://doris.example.com:8030",
          description: "可从公网访问的 Apache Doris 2.1+ FE HTTP 地址；不支持私网和本地网络地址。",
        },
        username: {
          label: "用户名",
          placeholder: "oc_reader",
          description: "请数据库管理员提供仅具目标数据库 SELECT_PRIV 的专用账户。",
        },
        password: {
          label: "密码",
          description: "数据库管理员提供的账户密码；通过 HTTP Basic 发送，公网地址应使用 HTTPS。",
        },
        defaultDatabase: {
          label: "默认数据库",
          placeholder: "analytics",
          description: "输入省略 database 时使用；未设置时查询和校验使用 information_schema，表操作仍须明确数据库。",
        },
      },
    },
  },
};
