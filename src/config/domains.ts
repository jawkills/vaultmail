export const DOMAINS = [
	{
		owner: "HALIM WINANDAR",
		domain: "bukanrst.online",
		allowRoot: true,
		subdomains: ["k9m2x", "q3n8v", "t6p1z", "u7w4a", "w4r8y"],
	},
	{
		owner: "HALIM WINANDAR",
		domain: "digitalinid.cloud",
		allowRoot: true,
		subdomains: ["a8v2k", "b2t9j", "m3q7w", "r8x4p", "z5n1c"],
	},
	{
		owner: "HALIM WINANDAR",
		domain: "halimwin.my.id",
		allowRoot: true,
		subdomains: ["a7k3m", "x9p2n", "b4q8r", "t6y1z", "c5w0d"],
	},
	{
		owner: "HALIM WINANDAR",
		domain: "bukanrst.my.id",
		allowRoot: true,
		subdomains: ["h2j9s", "m3v7k", "f8l1p", "g6u4e", "d0r5o"],
	},
] satisfies {
	owner: string;
	domain: string;
	allowRoot: boolean;
	subdomains: string[];
}[];

export const MASTER_DOMAINS = DOMAINS.map((entry) => entry.domain);
export const MASTER_DOMAIN_SET = new Set(MASTER_DOMAINS);
export const SUPPORTED_EMAIL_DOMAINS = DOMAINS.flatMap((entry) => {
	const subdomainDomains = entry.subdomains.map((label) => `${label}.${entry.domain}`);
	return entry.allowRoot ? [entry.domain, ...subdomainDomains] : subdomainDomains;
});
export const SUPPORTED_EMAIL_DOMAIN_SET = new Set(SUPPORTED_EMAIL_DOMAINS);
