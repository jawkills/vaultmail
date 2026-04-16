import { describe, expect, test } from "bun:test";
import { validateEmailDomain } from "@/utils/validation";

describe("validateEmailDomain", () => {
	test("accepts supported domains case-insensitively", () => {
		expect(validateEmailDomain("User@Bukanrst.Online")).toEqual({ valid: true });
		expect(validateEmailDomain("User@K9M2X.Bukanrst.Online")).toEqual({ valid: true });
		expect(validateEmailDomain("User@Halimwin.My.Id")).toEqual({ valid: true });
		expect(validateEmailDomain("User@A7K3M.Halimwin.My.Id")).toEqual({ valid: true });
		expect(validateEmailDomain("User@Bukanrst.My.Id")).toEqual({ valid: true });
		expect(validateEmailDomain("User@H2J9S.Bukanrst.My.Id")).toEqual({ valid: true });
	});

	test("rejects unconfigured subdomains under supported roots", () => {
		expect(validateEmailDomain("User@invalid.halimwin.my.id")).toMatchObject({
			valid: false,
			error: {
				error: {
					message: "Domain not supported",
					name: "DomainError",
				},
			},
		});
	});
});
