import { describe, expect, test } from "bun:test";
import { createTempmailClientScript } from "@/tempmail/client";

describe("createTempmailClientScript", () => {
	test("expands configured domains and removes domain mode branching", () => {
		const script = createTempmailClientScript(
			[
				{
					owner: "HALIM WINANDAR",
					domain: "bukanrst.online",
					allowRoot: true,
					subdomains: ["k9m2x", "q3n8v"],
				},
				{
					owner: "HALIM WINANDAR",
					domain: "digitalinid.cloud",
					allowRoot: false,
					subdomains: ["a8v2k"],
				},
			],
			"bukanrst.online",
		);

		expect(script).toContain(
			'const DOMAINS = ["bukanrst.online","k9m2x.bukanrst.online","q3n8v.bukanrst.online","a8v2k.digitalinid.cloud"];',
		);
		expect(script).toContain("const selectedDomain = domainSelect.value;");
		expect(script).not.toContain("domainMode");
	});
});
