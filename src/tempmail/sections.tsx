import { raw } from "hono/html";

type TempMailWorkspaceProps = {
	domains: string[];
};

type TempMailAddressWorkflowProps = {
	domains: string[];
	defaultDomain: string;
};

export function TempMailTopbar() {
	return (
		<header class="gm-header">
			<div class="gm-header-brand">
				<div class="gm-header-icon">📬</div>
				<h1 class="gm-header-title">
					Barid
					<span class="gm-version-pill">v1.0</span>
				</h1>
			</div>
			<div class="gm-status-pill">
				<div class="gm-status-dot" />
				All systems online
			</div>
		</header>
	);
}

export function TempMailSourceBar() {
	return (
		<div class="gm-source-bar">
			<a class="gm-source-btn" href="https://t.me/jawkills" target="_blank" rel="noreferrer">
				⚡ Get Source Code <span class="ver">v1.0</span> →
			</a>
		</div>
	);
}

export function TempMailHero() {
	return (
		<section class="gm-hero">
			<h2 class="gm-hero-title">Temporary Email</h2>
			<p class="gm-hero-copy">
				Generate disposable email addresses instantly. Receive messages in real-time. No
				registration needed.
			</p>
		</section>
	);
}

export function TempMailAddressWorkflow({ domains, defaultDomain }: TempMailAddressWorkflowProps) {
	return (
		<>
			<section class="gm-input-section">
				<div class="gm-input-shell">
					<input
						type="text"
						id="localPart"
						class="gm-username-input"
						placeholder="enter-username"
						autocomplete="off"
					/>
					<div class="gm-select-wrap">
						<select class="gm-domain-select" id="domainSelect">
							{domains.map((domain) => (
								<option value={domain} selected={domain === defaultDomain}>
									@{domain}
								</option>
							))}
						</select>
						<div class="gm-select-caret">▾</div>
					</div>
					<button class="gm-generate-btn" id="openBtn" type="button">
						Generate →
					</button>
				</div>

				<div class="gm-hidden-hooks" aria-hidden="true">
					<div id="domainChips">
						{domains.map((domain) => (
							<span class="domain-chip">{domain}</span>
						))}
					</div>
					<div id="suggestions" />
				</div>
			</section>

			<div class="gm-generator-status">
				<div class="gm-generator-active-mail" id="activeAddress">
					No mailbox active
				</div>
				<button class="gm-copy-btn" id="copyBtn" type="button">
					📋 Copy
				</button>
			</div>
			<div class="gm-generator-status-text" id="statusText">
				Generate a mailbox above to start receiving messages.
			</div>
		</>
	);
}

export function TempMailInboxPanel() {
	return (
		<div class="gm-inbox-panel gm-panel">
			<div class="gm-inbox-toolbar">
				<div class="gm-inbox-toolbar-main">
					<span class="gm-toolbar-icon">📥</span>
					<h2 class="gm-toolbar-title">Inbox</h2>
					<span class="gm-toolbar-count" id="mailCount">
						0
					</span>
				</div>
				<div class="gm-inbox-header-actions">
					<button class="gm-btn-icon" id="refreshBtn" title="Refresh inbox" type="button">
						{raw("↻")}
					</button>
					<button class="gm-btn-icon danger" id="deleteAllBtn" title="Delete all" type="button">
						{raw("✕")}
					</button>
				</div>
			</div>
			<div class="gm-email-list" id="emailList">
				<div class="feed-state feed-state--idle">
					<strong>No mailbox active</strong>
					<small>Generate a mailbox above to start receiving messages.</small>
				</div>
			</div>
			<div class="gm-hidden-meta" id="inboxMeta">
				No mailbox active
			</div>
		</div>
	);
}

export function TempMailViewerPanel() {
	return (
		<div class="gm-reader-panel gm-panel">
			<div class="gm-reader-empty-state" id="viewerBody">
				<div class="gm-reader-empty-icon">✉️</div>
				<h3 class="gm-reader-empty-title">Select a message</h3>
				<p class="gm-reader-empty-copy">Choose an email from the inbox to read it here</p>
			</div>
			<div class="gm-hidden-meta" id="emailMeta" />
		</div>
	);
}

export function TempMailWorkspace() {
	return (
		<section class="gm-main-grid">
			<div class="gm-main-left">
				<TempMailInboxPanel />
			</div>
			<div class="gm-main-right">
				<TempMailViewerPanel />
			</div>
		</section>
	);
}

export function TempMailFooter({ domains }: TempMailWorkspaceProps) {
	return (
		<footer class="gm-footer">
			<p>&copy; 2026 Barid. All rights reserved.</p>
			<div class="gm-footer-links">
				<a href="/docs" target="_blank" rel="noreferrer">
					Docs
				</a>
				<a href="/swagger" target="_blank" rel="noreferrer">
					Swagger
				</a>
				<a href="/openapi.json" target="_blank" rel="noreferrer">
					OpenAPI
				</a>
			</div>
			<p class="gm-footer-domains">Domains: {domains.join(", ")}</p>
		</footer>
	);
}
