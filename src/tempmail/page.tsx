import { raw } from "hono/html";
import { createTempmailClientScript } from "@/tempmail/client";
import {
	TempMailAddressWorkflow,
	TempMailFooter,
	TempMailHero,
	TempMailSourceBar,
	TempMailTopbar,
	TempMailWorkspace,
} from "@/tempmail/sections";
import { tempmailPageStyles } from "@/tempmail/styles";

type TempMailPageProps = {
	domains: string[];
	domainConfig: {
		owner: string;
		domain: string;
		allowRoot: boolean;
		subdomains: string[];
	}[];
};

export function TempMailPage({ domains, domainConfig }: TempMailPageProps) {
	const defaultDomain = domains[0] ?? "";
	const clientScript = createTempmailClientScript(domainConfig, defaultDomain);

	return (
		<html lang="en">
			<head>
				{raw("<!doctype html>")}
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<title>Barid — Temporary Email</title>
				<meta
					name="description"
					content="Generate disposable email addresses instantly. Receive messages in real time. No registration required."
				/>
				<link rel="preconnect" href="https://fonts.googleapis.com" />
				<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
				<link
					href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
					rel="stylesheet"
				/>
				<style>{tempmailPageStyles}</style>
			</head>
			<body>
				<div class="gm-loading-bar" style="width:0" />
				<TempMailTopbar />
				<TempMailSourceBar />
				<TempMailHero />
				<TempMailAddressWorkflow domains={domains} defaultDomain={defaultDomain} />
				<TempMailWorkspace />
				<TempMailFooter domains={domains} />
				<script>{raw(clientScript)}</script>
			</body>
		</html>
	);
}
