import { assertEquals } from "@std/assert";
import { scanClassContract } from "../src/check-class-contract.ts";

Deno.test("模板静态 class 均已登记在 class-contract.md", async () => {
  const { unregistered } = await scanClassContract();
  const names = [...unregistered.keys()].sort();
  assertEquals(
    names,
    [],
    `以下 class 未登记：${names.join(", ")}`,
  );
});
