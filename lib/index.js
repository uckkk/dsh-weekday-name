import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "星期名称";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "weekday_name",
    description: "返回日期对应的星期（中文/英文）。",
    parameters: {"date":{"type":"string","description":"日期，默认今天。"},"lang":{"type":"string","description":"zh 或 en，默认 zh。"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => { const d = a.date ? new Date(a.date) : new Date(); const zh = ["日", "一", "二", "三", "四", "五", "六"][d.getDay()]; const en = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getDay()]; return { output: a.lang === "en" ? en : `星期${zh}` }; })(args),
  }));
}

export { apply, inject, name };
