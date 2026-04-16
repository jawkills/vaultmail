import { createRoute } from "@hono/zod-openapi";
import {
	domainErrorResponseSchema,
	domainsSuccessResponseSchema,
	emailAddressParamSchema,
	emailDeleteSuccessResponseSchema,
	emailDetailSuccessResponseSchema,
	emailIdParamSchema,
	emailListSuccessResponseSchema,
	emailQuerySchema,
	emailsCountSuccessResponseSchema,
	emailsDeleteSuccessResponseSchema,
	notFoundErrorResponseSchema,
	validationErrorResponseSchema,
} from "./index";

// Get emails route
export const getEmailsRoute = createRoute({
	method: "get",
	path: "/emails/{emailAddress}",
	request: {
		params: emailAddressParamSchema,
		query: emailQuerySchema,
	},
	responses: {
		200: {
			content: {
				"application/json": {
					schema: emailListSuccessResponseSchema,
				},
			},
			description: "Successfully retrieved emails for the specified address",
		},
		404: {
			content: {
				"application/json": {
					schema: domainErrorResponseSchema,
				},
			},
			description: "Domain not supported - returns the supported master domains",
		},
		400: {
			content: {
				"application/json": {
					schema: validationErrorResponseSchema,
				},
			},
			description: "Validation error - invalid email format",
		},
	},
	tags: ["Emails"],
	summary: "Get emails",
	description:
		"Retrieve emails for a specific inbox address with pagination. Inbox addresses may use a supported master domain or one of its configured subdomains.",
});

// Get emails count route
export const getEmailsCountRoute = createRoute({
	method: "get",
	path: "/emails/count/{emailAddress}",
	request: {
		params: emailAddressParamSchema,
	},
	responses: {
		200: {
			content: {
				"application/json": {
					schema: emailsCountSuccessResponseSchema,
				},
			},
			description: "Successfully retrieved the count of emails for the specified address",
		},
		404: {
			content: {
				"application/json": {
					schema: domainErrorResponseSchema,
				},
			},
			description: "Domain not supported - returns the supported master domains",
		},
		400: {
			content: {
				"application/json": {
					schema: validationErrorResponseSchema,
				},
			},
			description: "Validation error - invalid email format",
		},
	},
	tags: ["Emails"],
	summary: "Get email count",
	description:
		"Retrieve the total number of emails for a specific inbox address. Inbox addresses may use a supported master domain or one of its configured subdomains.",
});

// Delete emails route
export const deleteEmailsRoute = createRoute({
	method: "delete",
	path: "/emails/{emailAddress}",
	request: {
		params: emailAddressParamSchema,
	},
	responses: {
		200: {
			content: {
				"application/json": {
					schema: emailsDeleteSuccessResponseSchema,
				},
			},
			description: "Successfully deleted all emails for the address",
		},
		400: {
			content: {
				"application/json": {
					schema: validationErrorResponseSchema,
				},
			},
			description: "Validation error - invalid email format",
		},
	},
	tags: ["Emails"],
	summary: "Delete all emails",
	description:
		"Delete all emails associated with the specified inbox address. The inbox address may use a supported master domain directly or one of its configured subdomains.",
});

// Get single email route
export const getEmailRoute = createRoute({
	method: "get",
	path: "/inbox/{emailId}",
	request: {
		params: emailIdParamSchema,
	},
	responses: {
		200: {
			content: {
				"application/json": {
					schema: emailDetailSuccessResponseSchema,
				},
			},
			description: "Successfully retrieved email details",
		},
		404: {
			content: {
				"application/json": {
					schema: notFoundErrorResponseSchema,
				},
			},
			description: "Email not found",
		},
		400: {
			content: {
				"application/json": {
					schema: validationErrorResponseSchema,
				},
			},
			description: "Validation error - invalid email ID format",
		},
	},
	tags: ["Inbox"],
	summary: "Get email inbox",
	description: "Retrieve full email content including HTML and text by email ID",
});

// Delete single email route
export const deleteEmailRoute = createRoute({
	method: "delete",
	path: "/inbox/{emailId}",
	request: {
		params: emailIdParamSchema,
	},
	responses: {
		200: {
			content: {
				"application/json": {
					schema: emailDeleteSuccessResponseSchema,
				},
			},
			description: "Successfully deleted the email",
		},
		404: {
			content: {
				"application/json": {
					schema: notFoundErrorResponseSchema,
				},
			},
			description: "Email not found",
		},
		400: {
			content: {
				"application/json": {
					schema: validationErrorResponseSchema,
				},
			},
			description: "Validation error - invalid email ID format",
		},
	},
	tags: ["Inbox"],
	summary: "Delete email inbox",
	description: "Delete a specific inbox by its email ID",
});

// Get domains route
export const getDomainsRoute = createRoute({
	method: "get",
	path: "/domains",
	responses: {
		200: {
			content: {
				"application/json": {
					schema: domainsSuccessResponseSchema,
				},
			},
			description: "List of selectable supported master domains used by the UI",
		},
	},
	tags: ["Domains"],
	summary: "Get master domains",
	description:
		"Retrieve the selectable master domains used by the UI when generating inbox addresses.",
});
