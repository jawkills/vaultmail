import { MASTER_DOMAINS, SUPPORTED_EMAIL_DOMAIN_SET } from "@/config/domains";
import { ERR } from "@/utils/http";
import { getDomain } from "@/utils/mail";

/**
 * Validate email domain after Zod validation
 * Returns validation result with error if invalid
 */
export function validateEmailDomain(emailAddress: string) {
	const domain = getDomain(emailAddress).toLowerCase();
	if (!SUPPORTED_EMAIL_DOMAIN_SET.has(domain)) {
		return {
			valid: false,
			error: ERR("Domain not supported", "DomainError", {
				supported_domains: MASTER_DOMAINS,
			}),
		};
	}
	return { valid: true };
}
