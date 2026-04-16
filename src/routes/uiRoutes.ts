import { Hono } from "hono";
import { DOMAINS, MASTER_DOMAINS } from "@/config/domains";
import { TempMailPage } from "@/tempmail/page";

const uiRoutes = new Hono<{ Bindings: CloudflareBindings }>();

uiRoutes.get("/", (c) =>
	c.html(
		TempMailPage({
			domains: MASTER_DOMAINS,
			domainConfig: DOMAINS,
		}),
	),
);

export default uiRoutes;
