import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "ClickHouse",
  description: "面向大规模数据 SQL 分析的列式数据库",
  auth: {
    custom_credential: {
      fields: {
        password: {
          label: "密码",
          placeholder: "输入密码",
          description: "ClickHouse 数据库用户的密码。对于 ClickHouse Cloud，请使用创建或重置服务用户时显示的服务密码。",
        },
        username: {
          label: "用户名",
          placeholder: "default",
          description: "用于 HTTP Basic 认证的 ClickHouse 数据库用户。默认的 ClickHouse 用户通常名为 default。",
        },
        baseUrl: {
          label: "基础 URL",
          placeholder: "https://your-cluster.clickhouse.cloud:8443",
          description:
            "您的 ClickHouse 实例的公共可访问 HTTP 端点，例如 https://host:8443。不支持私有和本地网络地址。请参阅 ClickHouse HTTP 接口文档：https://clickhouse.com/docs/interfaces/http",
        },
        defaultDatabase: {
          label: "默认数据库名称",
          placeholder: "default",
          description: "可选的默认数据库，当操作输入未指定数据库时，用于查询执行和表结构查找。",
        },
      },
    },
  },
};
