export const TEMPMAIL_STATE_MATRIX = {
	mailbox: {
		initial: "initial",
		active: "active",
		cleared: "cleared",
	},
	inbox: {
		idle: "idle",
		loading: "loading",
		empty: "empty",
		populated: "populated",
		failure: "failure",
	},
	message: {
		idle: "idle",
		loading: "loading",
		selected: "selected",
		failure: "failure",
	},
	attachments: {
		idle: "idle",
		loading: "loading",
		empty: "empty",
		available: "available",
		unavailable: "unavailable",
		messageMissing: "messageMissing",
		mailboxCleared: "mailboxCleared",
	},
} as const;

export const TEMPMAIL_STATUS_COPY = {
	initial: "Generate a mailbox above to start receiving messages.",
	invalidAddress: "Type or generate a valid mailbox first.",
	openingMailbox: "Opening mailbox...",
	inboxLoading: "Refreshing mailbox...",
	inboxSyncedPrefix: "Mailbox synced at ",
	inboxFailureFallback: "Failed to load mailbox",
	messageLoading: "Opening email...",
	messageFailureFallback: "Failed to open email",
	clearFailureFallback: "Failed to delete inbox",
	cleared: "Inbox cleared.",
	copyMissing: "No address to copy yet.",
	copied: "Address copied.",
	copyFailure: "Failed to copy address.",
} as const;

export const TEMPMAIL_VIEW_COPY = {
	activeAddress: {
		initial: "No mailbox active",
		cleared: "Mailbox cleared",
	},
	inbox: {
		initialMeta: "No mailbox active",
		initialBody: "Generate a mailbox above to start receiving messages.",
		loadingBody: "Loading mailbox messages...",
		emptyBody: "Inbox is empty. Send a test email to this address and refresh.",
		failureBody: "Mailbox refresh failed.",
		failureWithCachedBody:
			"Mailbox refresh failed. Previously synced messages remain visible below.",
	},
	message: {
		idleTitle: "No message selected",
		idleDetail: "Select an email from the inbox list.",
		idleBodyNoMailbox: "No mailbox active.",
		idleBodyWithMailbox: "No message selected.",
		loadingTitle: "Loading message",
		loadingDetail: "Fetching the selected email from the inbox.",
		loadingBody: "Opening selected message...",
		failureTitle: "Message unavailable",
		failureDetail: "The selected email could not be loaded.",
		htmlModeLabel: "HTML / sandboxed iframe",
		htmlModeDetail: "Rendered inside the existing sandbox boundary.",
		textModeLabel: "Text / readable fallback",
		textModeDetail: "Rendered as escaped text for direct reading.",
		bodyIdleLabel: "Reader mode unavailable",
		bodyIdleDetail: "Choose an inbox message to open the reader.",
		bodyLoadingLabel: "Preparing detail view",
		bodyLoadingDetail: "Clearing the previous message and loading the current selection.",
		bodyFailureLabel: "Message body unavailable",
		bodyFailureDetail: "Stale content has been removed until a message loads successfully.",
	},
	attachments: {
		title: "Attachments",
		idle: "Open a message to inspect attachment availability.",
		loading: "Inspecting attachment metadata for the selected message.",
		empty: "This message does not include attachments.",
		availablePrefix: "Attachment metadata loaded for ",
		availableSuffix: " file(s). Downloads use the live attachment endpoint.",
		unavailable:
			"Attachment metadata is available, but the storage-backed download service is unavailable until R2 is enabled for this account.",
		messageMissing:
			"Attachment metadata is unavailable because the selected message no longer exists.",
		mailboxCleared: "Mailbox cleared. Attachment metadata is no longer available.",
		downloadAction: "Download",
		unavailableAction: "Unavailable",
		downloadingAction: "Downloading...",
		serviceUnavailableLabel: "Service unavailable",
		messageMissingLabel: "Message missing",
	},
	inboxCleared: {
		metaPrefix: "Mailbox cleared for ",
		body: "This mailbox was cleared. Reopen it or generate a new address to receive fresh messages.",
	},
	messageCleared: {
		title: "Mailbox cleared",
		detail: "The active mailbox was deleted.",
		body: "Reopen the mailbox or generate a new address to inspect future messages.",
	},
} as const;
