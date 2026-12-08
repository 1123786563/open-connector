import type { ProviderTranslation } from "../types.ts";

export const translation: ProviderTranslation = {
  displayName: "Cloudflare",
  description: "部署网站与 Worker，管理 DNS、KV、R2、邮件路由与浏览器渲染。",
  auth: {
    api_key: {
      label: "API 令牌",
      description: "在 https://dash.cloudflare.com/profile/api-tokens 创建限定权限的 API Token，选择所需产品的权限。",
    },
    oauth2: {
      authorizationOptions: {
        "account-settings.read": {
          label: "读取账户",
          description: "列出账户并读取账户设置。",
        },
        "memberships.read": {
          label: "读取账户归属",
          description: "列出您所属的账户。",
        },
        "d1.read": {
          label: "读取 D1",
          description: "列出数据库并查看设置。",
        },
        "d1.write": {
          label: "管理 D1",
          description: "管理数据库并执行 SQL。",
        },
        "workers-r2-bucket-item.read": {
          label: "读取 R2 对象",
          description: "读取已授权存储桶中的对象。",
        },
        "workers-r2-bucket-item.write": {
          label: "管理 R2 对象",
          description: "申请对象级写入权限。通过 REST 删除对象时请选择 workers-r2.write。",
        },
        "dns.read": {
          label: "读取 DNS",
          description: "读取 DNS 记录。",
        },
        "dns.write": {
          label: "管理 DNS",
          description: "创建、更新和删除 DNS 记录。",
        },
        "zone.read": {
          label: "读取区域",
          description: "读取域名及其名称服务器。",
        },
        "zone.write": {
          label: "管理区域",
          description: "创建和管理域名区域。",
        },
        "zone-settings.read": {
          label: "读取区域设置",
          description: "查看 SSL 与缓存设置。",
        },
        "zone-dns-settings.read": {
          label: "读取 DNS 设置",
          description: "查看区域 DNS 设置。",
        },
        "page.read": {
          label: "读取 Pages",
          description: "查看 Pages 项目与部署。",
        },
        "page.write": {
          label: "管理 Pages",
          description: "创建站点、部署资源并配置域名与环境变量。",
        },
        "workers-scripts.read": {
          label: "读取 Workers",
          description: "读取 Worker 代码与设置。",
        },
        "workers-scripts.write": {
          label: "更新 Workers",
          description: "部署和配置现有 Worker。",
        },
        "workers-scripts.admin": {
          label: "管理 Workers",
          description: "创建、删除 Worker 并部署代码。",
        },
        "workers-ci.read": {
          label: "读取构建",
          description: "查看 Worker 构建与日志。",
        },
        "workers-ci.write": {
          label: "管理构建",
          description: "启动和取消 Worker 构建。",
        },
        "workers-kv-storage.read": {
          label: "读取 KV",
          description: "读取命名空间与存储值。",
        },
        "workers-kv-storage.write": {
          label: "管理 KV",
          description: "创建命名空间并管理存储值。",
        },
        "workers-routes.read": {
          label: "读取 Worker 路由",
          description: "查看路由与自定义域名。",
        },
        "workers-routes.write": {
          label: "管理 Worker 路由",
          description: "将 Worker 绑定到路由与自定义域名。",
        },
        "workers-r2.read": {
          label: "读取 R2",
          description: "读取存储桶、对象与存储设置。",
        },
        "workers-r2.write": {
          label: "管理 R2",
          description: "管理存储桶、对象与存储设置。",
        },
        "queues.read": {
          label: "读取 Queues",
          description: "查看 R2 事件通知使用的队列。",
        },
        "queues.write": {
          label: "管理 Queues",
          description: "配置 R2 事件通知使用的队列。",
        },
        "email-routing-address.read": {
          label: "读取邮件目标地址",
          description: "列出邮件转发目标地址。",
        },
        "email-routing-rule.read": {
          label: "读取邮件路由",
          description: "查看邮件转发规则。",
        },
        "email-routing-rule.write": {
          label: "管理邮件路由",
          description: "创建、更新和删除邮件转发规则。",
        },
        "browser-rendering.read": {
          label: "读取 Browser Run",
          description: "读取浏览器渲染资源。",
        },
        "browser-rendering.write": {
          label: "运行浏览器渲染",
          description: "渲染网页并提取结构化内容。",
        },
      },
    },
  },
};
