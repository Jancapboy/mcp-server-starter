# MCP Server Starter

🚀 快速构建 MCP (Model Context Protocol) 服务的 TypeScript 模板

## 特性

- ✨ **TypeScript** - 完整类型支持
- 🧪 **Vitest** - 高性能测试框架
- 📦 **MCP SDK** - 官方 SDK 支持
- 🔧 **ESLint + Prettier** - 代码质量工具
- 🤖 **GitHub Actions** - CI/CD 自动化
- 📚 **完整示例** - 工具、资源、提示的实现

## 快速开始

```bash
# 克隆模板
git clone https://github.com/Jancapboy/mcp-server-starter.git
cd mcp-server-starter

# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build

# 测试
npm test
```

## 项目结构

```
mcp-server-starter/
├── src/
│   ├── index.ts          # 主入口
│   ├── tools/            # 工具实现
│   │   └── example.ts
│   └── resources/        # 资源实现
│       └── example.ts
├── tests/
│   └── *.test.ts         # 测试文件
├── .github/workflows/
│   └── ci.yml           # CI/CD 配置
├── package.json
├── tsconfig.json
├── vitest.config.ts
└── README.md
```

## 使用方法

### 添加新工具

```typescript
// 在 src/index.ts 中添加工具定义
const tools = [
  // ... 现有工具
  {
    name: "my_tool",
    description: "我的工具",
    inputSchema: {
      type: "object",
      properties: {
        param: { type: "string" }
      },
      required: ["param"]
    }
  }
];

// 添加处理函数
const toolHandlers = {
  // ... 现有处理器
  my_tool: ({ param }) => ({ result: param })
};
```

### 添加新资源

```typescript
const resources = [
  // ... 现有资源
  {
    uri: "starter://my-resource",
    name: "My Resource",
    description: "我的资源",
    mimeType: "application/json"
  }
];
```

### 测试 MCP 服务器

```bash
# 使用 MCP Inspector
npx @modelcontextprotocol/inspector npm run dev
```

## 与 Claude Desktop 集成

在 `~/.config/claude-desktop.json` 添加:

```json
{
  "mcpServers": {
    "starter": {
      "command": "node",
      "args": ["/path/to/mcp-server-starter/dist/index.js"]
    }
  }
}
```

## License

MIT
