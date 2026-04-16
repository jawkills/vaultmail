import {
	TEMPMAIL_STATE_MATRIX,
	TEMPMAIL_STATUS_COPY,
	TEMPMAIL_VIEW_COPY,
} from "@/tempmail/clientContract";

function asJson(value: unknown) {
	return JSON.stringify(value);
}

type TempMailDomainConfig = {
	owner: string;
	domain: string;
	allowRoot: boolean;
	subdomains: string[];
};

export function createTempmailClientScript(
	domainConfig: TempMailDomainConfig[],
	defaultDomain: string,
) {
	const domains = domainConfig.flatMap((entry) => {
		const finalDomains = entry.subdomains.map((label) => `${label}.${entry.domain}`);
		return entry.allowRoot ? [entry.domain, ...finalDomains] : finalDomains;
	});

	return `
			const DOMAIN_CONFIG = ${asJson(domainConfig)};
			const DOMAINS = ${asJson(domains)};
			const DEFAULT_DOMAIN = ${asJson(defaultDomain)};
		const STATE = ${asJson(TEMPMAIL_STATE_MATRIX)};
		const STATUS_COPY = ${asJson(TEMPMAIL_STATUS_COPY)};
		const VIEW_COPY = ${asJson(TEMPMAIL_VIEW_COPY)};
		const RANDOM_WORDS = [
			"angin", "apel", "awan", "batu", "bulan", "cahaya", "daun", "ember", "galaksi", "gelas",
			"hujan", "jalan", "kamera", "kapal", "kopi", "kursi", "langit", "lemari", "mangga", "meja",
			"meteor", "motor", "naga", "ombak", "padi", "pelangi", "pena", "radio", "roket", "rumah",
			"sinar", "surya", "tas", "teh", "topi", "ular", "vapor", "wajan", "zebra", "bintang",
			"halim", "kucing", "pisang", "robot", "senja", "taman", "kapur", "kompas", "petir", "sutra"
		];

		const state = {
			address: "",
			clearedAddress: "",
			emails: [],
			selectedId: "",
			selectedEmail: null,
			attachments: [],
			timer: null,
			sessionToken: 0,
			mailboxState: STATE.mailbox.initial,
			inboxState: STATE.inbox.idle,
			messageState: STATE.message.idle,
			attachmentState: STATE.attachments.idle,
			attachmentDetail: "",
			downloadingAttachmentId: "",
			statusKey: "initial",
			statusDetail: "",
			inboxError: "",
			messageError: "",
		};

		const localPartInput = document.getElementById("localPart");
		const domainSelect = document.getElementById("domainSelect");
		const openBtn = document.getElementById("openBtn");
		const copyBtn = document.getElementById("copyBtn");
		const refreshBtn = document.getElementById("refreshBtn");
		const deleteAllBtn = document.getElementById("deleteAllBtn");
		const activeAddress = document.getElementById("activeAddress");
		const statusText = document.getElementById("statusText");
		const mailCount = document.getElementById("mailCount");
		const inboxMeta = document.getElementById("inboxMeta");
		const emailList = document.getElementById("emailList");
		const emailMeta = document.getElementById("emailMeta");
		const viewerBody = document.getElementById("viewerBody");
		const attachmentState = document.getElementById("attachmentState");
		const attachmentMeta = document.getElementById("attachmentMeta");
		const attachmentList = document.getElementById("attachmentList");
		const suggestions = document.getElementById("suggestions");
		const domainChips = document.getElementById("domainChips");
		const loadingBar = document.querySelector(".gm-loading-bar");

		function pickWord() {
			return RANDOM_WORDS[Math.floor(Math.random() * RANDOM_WORDS.length)];
		}

		function randomLocalPart() {
			const maybeThird = Math.random() < 0.3 ? pickWord() : "";
			const maybeNum = Math.random() < 0.65 ? String(Math.floor(Math.random() * 900 + 100)) : "";
			return pickWord() + pickWord() + maybeThird + maybeNum;
		}

		function presetAliases() {
			return [randomLocalPart(), randomLocalPart(), randomLocalPart()];
		}

		function sanitizeLocalPart(v) {
			return v.toLowerCase().replace(/[^a-z0-9._%+-]/g, "");
		}

		function titleCaseWords(value) {
			return value
				.split(/\\s+/)
				.filter(Boolean)
				.map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
				.join(" ");
		}

		function normalizeSenderToken(value) {
			return String(value || "")
				.toLowerCase()
				.replace(/^bounces\\+\\d+-[a-f0-9]+-/i, "")
				.replace(/[._+-]+/g, " ")
				.replace(/\\s+/g, " ")
				.trim();
		}

		function isGenericSenderName(value) {
			const normalized = normalizeSenderToken(value);
			if (!normalized) return true;
			if (normalized.length <= 2) return true;
			return ["no reply", "noreply", "do not reply", "donotreply", "notification", "notifications", "mailer", "mail", "support", "admin", "hello", "team", "info", "bounce", "bounces"].includes(normalized);
		}

		function extractAddressParts(from) {
			if (!from) return { displayName: "", address: "", local: "", domain: "" };
			const match = String(from).match(/^\\s*"?([^"<]*)"?\\s*<([^>]+)>\\s*$/);
			const address = (match ? match[2] : String(from)).trim();
			const displayName = (match ? match[1] : "").trim().replace(/^"|"$/g, "");
			const parts = address.split("@");
			const local = (parts[0] || "").trim();
			const domain = (parts[1] || "").trim();
			return { displayName, address, local, domain };
		}

		function deriveBrandNameFromDomain(domain) {
			if (!domain) return "";
			const ignoredLabels = ["www", "mail", "email", "mailer", "notify", "notification", "notifications", "tm", "mg", "send", "smtp"];
			const labels = domain
				.split(".")
				.map(part => normalizeSenderToken(part))
				.filter(Boolean);
			const candidate = [...labels]
				.reverse()
				.find(part => part.length > 2 && !ignoredLabels.includes(part));
			const normalized = candidate || labels[0] || "";
			return normalized ? titleCaseWords(normalized) : "";
		}

		function extractSenderName(from, subject) {
			const { displayName, address, local, domain } = extractAddressParts(from);
			const brandName = deriveBrandNameFromDomain(domain);
			if (displayName && !isGenericSenderName(displayName)) {
				if (brandName && displayName.trim().length <= 3) return brandName;
				return displayName;
			}

			const subjectMatch = String(subject || "").match(/^\\s*(?:re|fwd?)\\s*:\\s*(.+)$/i);
			const cleanedSubject = (subjectMatch ? subjectMatch[1] : String(subject || ""))
				.replace(/\\[[^\\]]+\\]/g, " ")
				.replace(/\\s+/g, " ")
				.trim();

			const normalizedLocal = normalizeSenderToken(local);
			if (normalizedLocal && !isGenericSenderName(normalizedLocal)) {
				return titleCaseWords(normalizedLocal);
			}

			if (brandName) return brandName;

			if (cleanedSubject) return cleanedSubject.slice(0, 48).trim();

			return address || from || "Unknown sender";
		}

		function escapeHtml(input) {
			return String(input)
				.replaceAll("&", "&amp;")
				.replaceAll("<", "&lt;")
				.replaceAll(">", "&gt;")
				.replaceAll('"', "&quot;")
				.replaceAll("'", "&#39;");
		}

		function formatDate(ts) {
			return new Date(ts * 1000).toLocaleString();
		}

		function safeText(v) {
			return v == null || v === "" ? "This message has no readable text content." : v;
		}

		function buildMessagePreview(email) {
			const text = String(email.text_content || "")
				.replace(/https?:\\/\\/\\S+/gi, " ")
				.replace(/\\[[^\\]]*\\]/g, " ")
				.replace(/\\s+/g, " ")
				.trim();

			if (text) return text.slice(0, 140).trim();

			const subject = String(email.subject || "")
				.replace(/\\s+/g, " ")
				.trim();

			if (subject) return subject;

			if (email.has_attachments && email.attachment_count > 0) {
				return "Message with attachment" + (email.attachment_count > 1 ? "s" : "");
			}

			return "Empty message";
		}

		function formatFileSize(size) {
			if (!Number.isFinite(size) || size < 1024) return size + " B";
			const units = ["KB", "MB", "GB"];
			let val = size / 1024;
			let i = 0;
			while (val >= 1024 && i < units.length - 1) { val /= 1024; i++; }
			return val.toFixed(val >= 10 ? 0 : 1) + " " + units[i];
		}

		function extractDocumentParts(html) {
			const source = String(html || "");
			const headMatch = source.match(new RegExp("<head[^>]*>([\\s\\S]*?)<\\/head>", "i"));
			const bodyMatch = source.match(new RegExp("<body[^>]*>([\\s\\S]*?)<\\/body>", "i"));
			return {
				head: headMatch ? headMatch[1] : "",
				body: bodyMatch ? bodyMatch[1] : source,
			};
		}

		function buildViewerDocument(html) {
			const parts = extractDocumentParts(html);
			return '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
				parts.head +
				'<style>' +
					'html,body{margin:0;padding:0;overflow:visible!important;max-height:none!important;height:auto!important;background:#fff;}' +
					'body{color:#111827;font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;width:100%!important;max-width:none!important;min-width:0!important;}' +
					'img,svg,video,iframe,table{max-width:100%!important;}' +
					'table{border-collapse:collapse!important;table-layout:auto!important;}' +
					'div,section,article,main,header,footer,table,tbody,tr,td{max-height:none!important;max-width:none!important;}' +
					'body>*,body div,body section,body article,body main{max-width:none!important;margin-left:0!important;margin-right:0!important;}' +
					'center,table[align="center"],#bodyTable,#bodyCell,.main,.footer{width:100%!important;max-width:none!important;margin-left:0!important;margin-right:0!important;}' +
					'#bodyTable{min-width:0!important;}' +
					'[style*="max-width"],[style*="width:"],[width]{max-width:100%!important;}' +
					'[style*="width: 560px"],[style*="width:560px"],[style*="width: 600px"],[style*="width:600px"]{width:100%!important;}' +
					'[style*="margin: 0 auto"],[style*="margin:0 auto"],[align="center"],center{margin-left:0!important;margin-right:0!important;}' +
					'[style*="overflow"],[style*="overflow-y"],[style*="overflow-x"]{overflow:visible!important;}' +
					'[style*="max-height"],[style*="height"]{max-height:none!important;}' +
					'td[style*="padding: 0 16px"],td[style*="padding:0 16px"]{padding-left:0!important;padding-right:0!important;}' +
					'body *{box-sizing:border-box;}' +
				'</style></head><body>' + parts.body + '</body></html>';
		}

		function hydrateViewerIframe(iframe, html) {
			const syncHeight = () => {
				try {
					const doc = iframe.contentDocument;
					if (!doc || !doc.body || !doc.documentElement) return;
					doc.body.style.margin = "0";
					doc.body.style.overflow = "hidden";
					doc.documentElement.style.overflow = "hidden";
					const h = Math.max(doc.body.scrollHeight || 0, doc.documentElement.scrollHeight || 0, 420);
					iframe.style.height = h + "px";
				} catch (_e) { /* no-op */ }
			};

			iframe.addEventListener("load", () => {
				syncHeight();
				setTimeout(syncHeight, 60);
				setTimeout(syncHeight, 180);
				setTimeout(syncHeight, 420);
				setTimeout(syncHeight, 900);
				try {
					const doc = iframe.contentDocument;
					if (!doc) return;
					Array.from(doc.images || []).forEach(img => {
						img.addEventListener("load", syncHeight, { once: true });
					});
					if (typeof ResizeObserver !== "undefined") {
						const obs = new ResizeObserver(() => syncHeight());
						obs.observe(doc.body);
						obs.observe(doc.documentElement);
						setTimeout(() => obs.disconnect(), 5000);
					}
					let attempts = 0;
					const poll = setInterval(() => { syncHeight(); attempts++; if (attempts >= 20) clearInterval(poll); }, 250);
				} catch (_e) { /* no-op */ }
			}, { once: true });

			iframe.srcdoc = buildViewerDocument(html);
		}

		function showLoading() {
			if (loadingBar) loadingBar.style.width = "70%";
		}

		function hideLoading() {
			if (loadingBar) {
				loadingBar.style.width = "100%";
				setTimeout(() => { loadingBar.style.width = "0"; }, 300);
			}
		}

		function stopPolling() {
			if (state.timer) { clearInterval(state.timer); state.timer = null; }
		}

		function buildStateBlock(tone, title, detail) {
			return '<div class="feed-state feed-state--' + tone + '">' +
				'<strong>' + escapeHtml(title) + '</strong>' +
				'<small>' + escapeHtml(detail) + '</small>' +
			'</div>';
		}

		function buildBanner(detail) {
			return '<div class="feed-banner"><strong>Refresh issue</strong><small>' + escapeHtml(detail) + '</small></div>';
		}

			function buildAddress() {
				const local = sanitizeLocalPart(localPartInput.value.trim());
				const selectedDomain = domainSelect.value;
				return local && selectedDomain ? local + "@" + selectedDomain : "";
			}

		function setStatus(key, detail) {
			state.statusKey = key;
			state.statusDetail = detail || "";
		}

		function syncSelection(selectNewest) {
			if (selectNewest && state.emails[0]) {
				state.selectedId = state.emails[0].id;
				return;
			}
			if (state.selectedId && !state.emails.some(e => e.id === state.selectedId)) {
				state.selectedId = state.emails[0]?.id || "";
				return;
			}
			if (!state.selectedId && state.emails[0]) {
				state.selectedId = state.emails[0].id;
			}
		}

		function resetAttachments(next, detail) {
			state.attachments = [];
			state.attachmentState = next;
			state.attachmentDetail = detail || "";
			state.downloadingAttachmentId = "";
		}

		function clearSelectedMessage(nextMsg, nextAtt, attDetail) {
			state.selectedEmail = null;
			state.messageState = nextMsg;
			resetAttachments(nextAtt, attDetail);
		}

		function deriveStatusText() {
			switch (state.statusKey) {
				case "invalidAddress": return STATUS_COPY.invalidAddress;
				case "openingMailbox": return STATUS_COPY.openingMailbox;
				case "inboxLoading": return STATUS_COPY.inboxLoading;
				case "inboxFailure": return state.statusDetail || STATUS_COPY.inboxFailureFallback;
				case "messageLoading": return STATUS_COPY.messageLoading;
				case "messageFailure": return state.statusDetail || STATUS_COPY.messageFailureFallback;
				case "clearFailure": return state.statusDetail || STATUS_COPY.clearFailureFallback;
				case "cleared": return STATUS_COPY.cleared;
				case "copyMissing": return STATUS_COPY.copyMissing;
				case "copied": return STATUS_COPY.copied;
				case "copyFailure": return state.statusDetail || STATUS_COPY.copyFailure;
				case "synced": return STATUS_COPY.inboxSyncedPrefix + state.statusDetail;
				default: return STATUS_COPY.initial;
			}
		}

		function deriveInboxMetaText() {
			if (!state.address) {
				if (state.mailboxState === STATE.mailbox.cleared && state.clearedAddress) {
					return VIEW_COPY.inboxCleared.metaPrefix + state.clearedAddress;
				}
				return VIEW_COPY.inbox.initialMeta;
			}
			if (state.mailboxState === STATE.mailbox.cleared) {
				return VIEW_COPY.inboxCleared.metaPrefix + state.address;
			}
			if (state.inboxState === STATE.inbox.loading && !state.emails.length) {
				return "Loading inbox for " + state.address;
			}
			if (state.inboxState === STATE.inbox.failure && !state.emails.length) {
				return "Inbox unavailable for " + state.address;
			}
			return state.emails.length + " message" + (state.emails.length === 1 ? "" : "s") + " for " + state.address;
		}

		function deriveAttachmentText() {
			switch (state.attachmentState) {
				case STATE.attachments.loading: return VIEW_COPY.attachments.loading;
				case STATE.attachments.empty: return VIEW_COPY.attachments.empty;
				case STATE.attachments.available: return VIEW_COPY.attachments.availablePrefix + state.attachments.length + VIEW_COPY.attachments.availableSuffix;
				case STATE.attachments.unavailable: return state.attachmentDetail || VIEW_COPY.attachments.unavailable;
				case STATE.attachments.messageMissing: return state.attachmentDetail || VIEW_COPY.attachments.messageMissing;
				case STATE.attachments.mailboxCleared: return VIEW_COPY.attachments.mailboxCleared;
				default: return VIEW_COPY.attachments.idle;
			}
		}

		/* ========== RENDERERS ========== */

		function renderDomains() {
			domainSelect.innerHTML = DOMAINS.map(d => '<option value="' + d + '">@' + d + '</option>').join("");
			domainSelect.value = DEFAULT_DOMAIN;
			if (domainChips) {
				domainChips.innerHTML = DOMAINS.map(d => '<span class="domain-chip">' + escapeHtml(d) + '</span>').join("");
			}
		}

		function renderSuggestions() {
			if (!suggestions) return;
			suggestions.innerHTML = presetAliases()
				.map(a => '<button class="suggestion" type="button" data-alias="' + a + '">' + a + '</button>')
				.join("");
			Array.from(suggestions.querySelectorAll("[data-alias]")).forEach(chip => {
				chip.addEventListener("click", () => {
					localPartInput.value = chip.dataset.alias;
					updateAddressPreview();
				});
			});
		}

		function renderAddressPreview() {
			let label = VIEW_COPY.activeAddress.initial;
			if (state.mailboxState === STATE.mailbox.cleared) {
				label = VIEW_COPY.activeAddress.cleared;
			} else if (state.address) {
				label = state.address;
			} else {
				label = buildAddress() || VIEW_COPY.activeAddress.initial;
			}
			if (activeAddress) {
				activeAddress.textContent = label;
				activeAddress.dataset.state = state.mailboxState;
				activeAddress.dataset.inboxState = state.inboxState;
			}
		}

		function renderStatus() {
			if (statusText) {
				statusText.textContent = deriveStatusText();
				statusText.dataset.statusKey = state.statusKey;
				statusText.dataset.mailboxState = state.mailboxState;
				statusText.dataset.inboxState = state.inboxState;
				statusText.dataset.messageState = state.messageState;
			}
		}

		function renderControls() {
			const draft = buildAddress();
			const canCopy = Boolean(draft || state.address);
			const hasMailbox = Boolean(state.address);
			const busy = state.inboxState === STATE.inbox.loading;

			copyBtn.disabled = !canCopy;
			refreshBtn.disabled = !hasMailbox || busy;
			openBtn.disabled = state.statusKey === "openingMailbox";
			openBtn.textContent = state.statusKey === "openingMailbox" ? "Opening..." : "Generate →";
			copyBtn.textContent = state.statusKey === "copied" ? "✅ Copied!" : "📋 Copy";
			copyBtn.removeAttribute("data-copied");
			if (state.statusKey === "copied") copyBtn.setAttribute("data-copied", "");
			refreshBtn.textContent = busy ? "..." : "↻";
			if (mailCount) mailCount.textContent = String(state.emails.length);
		}

		function renderInbox() {
			if (inboxMeta) {
				inboxMeta.textContent = deriveInboxMetaText();
				inboxMeta.dataset.state = state.inboxState;
			}
			emailList.dataset.state = state.inboxState;

			if (!state.address) {
				emailList.innerHTML = buildStateBlock("idle", "No mailbox active", VIEW_COPY.inbox.initialBody);
				return;
			}
			if (state.mailboxState === STATE.mailbox.cleared) {
				emailList.innerHTML = buildStateBlock("empty", "Mailbox cleared", VIEW_COPY.inboxCleared.body);
				return;
			}
			if (state.inboxState === STATE.inbox.loading && !state.emails.length) {
				emailList.innerHTML = buildStateBlock("loading", "Refreshing mailbox", VIEW_COPY.inbox.loadingBody);
				return;
			}
			if (state.inboxState === STATE.inbox.failure && !state.emails.length) {
				emailList.innerHTML = buildStateBlock("failure", "Inbox unavailable", state.inboxError || VIEW_COPY.inbox.failureBody);
				return;
			}
			if (!state.emails.length) {
				emailList.innerHTML = buildStateBlock("empty", "Mailbox ready", VIEW_COPY.inbox.emptyBody);
				return;
			}

			const banner = state.inboxState === STATE.inbox.failure
				? buildBanner(state.inboxError || VIEW_COPY.inbox.failureWithCachedBody) : "";

			emailList.innerHTML = banner + state.emails.map(email => {
				const active = email.id === state.selectedId ? " active" : "";
				const selected = email.id === state.selectedId;
				const sender = extractSenderName(email.from_address, email.subject);
				const subject = email.subject || "(no subject)";
				const previewText = buildMessagePreview(email);
				const attBadge = email.has_attachments && email.attachment_count > 0
					? '<span class="mail-item__attachment">📎 ' + email.attachment_count + '</span>' : '';
				return '<article class="mail-item' + active + '" data-id="' + email.id + '" data-selected="' + (selected ? 'true' : 'false') + '">' +
					'<div class="mail-item__row">' +
						'<span class="mail-item__sender">' + escapeHtml(sender) + '</span>' +
						'<span class="mail-item__time">' + escapeHtml(formatDate(email.received_at)) + '</span>' +
					'</div>' +
					'<div class="mail-item__headline">' +
						'<span class="mail-item__subject">' + escapeHtml(subject) + '</span>' +
						attBadge +
					'</div>' +
					'<div class="mail-item__preview">' + escapeHtml(previewText) + '</div>' +
				'</article>';
			}).join("");

			Array.from(emailList.querySelectorAll(".mail-item")).forEach(item => {
				item.addEventListener("click", () => openMessage(item.dataset.id));
			});
		}

		function renderMessage() {
			if (emailMeta) emailMeta.dataset.state = state.messageState;
			viewerBody.dataset.state = state.messageState;

			if (state.messageState === STATE.message.loading) {
				viewerBody.innerHTML = '<div class="viewer-body-shell" data-mode="loading">' +
					'<div class="nb-empty-icon">⏳</div>' +
					'<div class="nb-empty-title">Loading</div>' +
					'<div class="nb-empty-sub">' + VIEW_COPY.message.loadingBody + '</div>' +
				'</div>';
				return;
			}
			if (state.messageState === STATE.message.failure) {
				viewerBody.innerHTML = '<div class="viewer-body-shell" data-mode="failure">' +
					'<div class="nb-empty-icon">!</div>' +
					'<div class="nb-empty-title">Message error</div>' +
					'<div class="nb-empty-sub">' + escapeHtml(state.messageError || STATUS_COPY.messageFailureFallback) + '</div>' +
				'</div>';
				return;
			}
			if (!state.selectedEmail) {
				const cleared = state.mailboxState === STATE.mailbox.cleared;
				const title = cleared ? VIEW_COPY.messageCleared.title : VIEW_COPY.message.idleTitle;
				const body = cleared ? VIEW_COPY.messageCleared.body : (state.address ? VIEW_COPY.message.idleBodyWithMailbox : VIEW_COPY.message.idleBodyNoMailbox);
				viewerBody.innerHTML = '<div class="viewer-body-shell" data-mode="idle">' +
					'<div class="nb-empty-icon">' + (cleared ? '🗑' : '✉️') + '</div>' +
					'<div class="nb-empty-title">' + escapeHtml(title) + '</div>' +
					'<div class="nb-empty-sub">' + escapeHtml(body) + '</div>' +
				'</div>';
				return;
			}

			viewerBody.innerHTML =
				'<div class="viewer-meta">' +
					'<div class="viewer-mail-head">' +
						'<div class="viewer-mail-kicker">Message preview</div>' +
						'<div class="viewer-mail-subject">' + escapeHtml(state.selectedEmail.subject || "(no subject)") + '</div>' +
						'<div class="viewer-mail-from">From ' + escapeHtml(extractSenderName(state.selectedEmail.from_address, state.selectedEmail.subject)) + ' &lt;' + escapeHtml(state.selectedEmail.from_address.replace(/^[^<]*<|>/g, "").trim() || state.selectedEmail.from_address) + '&gt;</div>' +
						'<div class="viewer-mail-grid">' +
							'<div class="viewer-mail-row"><span>To</span><strong>' + escapeHtml(state.selectedEmail.to_address) + '</strong></div>' +
							'<div class="viewer-mail-row"><span>Received</span><strong>' + escapeHtml(formatDate(state.selectedEmail.received_at)) + '</strong></div>' +
							'<div class="viewer-mail-row viewer-mail-row--wide"><span>Preview</span><strong>' + escapeHtml(buildMessagePreview(state.selectedEmail)) + '</strong></div>' +
						'</div>' +
					'</div>' +
				'</div>' +
				'<div class="viewer-body-content">' +
					'<div class="nb-mail-detail"><iframe sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe></div>' +
				'</div>' +
				'<div id="attachmentState" data-state="' + state.attachmentState + '"></div>' +
				'<div id="attachmentMeta" style="display:none">' + deriveAttachmentText() + '</div>' +
				'<div id="attachmentList"></div>';

			const html = state.selectedEmail.html_content || '<pre style="font-family: JetBrains Mono, monospace; white-space: pre-wrap; padding: 28px; margin: 0; line-height: 1.6;">' + escapeHtml(safeText(state.selectedEmail.text_content)) + '</pre>';
			const iframe = viewerBody.querySelector("iframe");
			hydrateViewerIframe(iframe, html);

			renderAttachments();
		}

		function renderAttachments() {
			const attListEl = document.getElementById("attachmentList");
			const attStateEl = document.getElementById("attachmentState");
			if (!attListEl) return;
			if (attStateEl) attStateEl.dataset.state = state.attachmentState;

			if (state.attachmentState === STATE.attachments.loading) {
				attListEl.innerHTML = '<div class="gm-attachments-panel"><div class="gm-attachments-head"><strong>' + VIEW_COPY.attachments.title + '</strong><small>' + VIEW_COPY.attachments.loading + '</small></div></div>';
				return;
			}
			if (state.attachmentState === STATE.attachments.mailboxCleared) {
				attListEl.innerHTML = '<div class="gm-attachments-panel"><div class="gm-attachments-head"><strong>Mailbox cleared</strong><small>' + VIEW_COPY.attachments.mailboxCleared + '</small></div></div>';
				return;
			}
			if (state.attachmentState === STATE.attachments.messageMissing) {
				attListEl.innerHTML = '<div class="gm-attachments-panel"><div class="gm-attachments-head"><strong>' + VIEW_COPY.attachments.messageMissingLabel + '</strong><small>' + escapeHtml(state.attachmentDetail || VIEW_COPY.attachments.messageMissing) + '</small></div></div>';
				return;
			}
			if (!state.attachments.length) {
				if (state.selectedEmail && state.selectedEmail.has_attachments) return;
				attListEl.innerHTML = "";
				return;
			}

			const warning = state.attachmentState === STATE.attachments.unavailable
				? '<div class="attachment-warning"><strong>' + VIEW_COPY.attachments.serviceUnavailableLabel + '</strong><small>' + escapeHtml(state.attachmentDetail || VIEW_COPY.attachments.unavailable) + '</small></div>'
				: '';
			const dlUnavailable = state.attachmentState === STATE.attachments.unavailable;

			attListEl.innerHTML = '<div class="gm-attachments-panel">' +
				'<div class="gm-attachments-head"><strong>' + VIEW_COPY.attachments.title + '</strong><small>' + deriveAttachmentText() + '</small></div>' +
				warning +
				'<div class="attachment-items">' + state.attachments.map(att => {
					const dl = state.downloadingAttachmentId === att.id;
					const btnDisabled = dlUnavailable || state.downloadingAttachmentId !== "";
					const btnLabel = dlUnavailable ? VIEW_COPY.attachments.unavailableAction : (dl ? VIEW_COPY.attachments.downloadingAction : VIEW_COPY.attachments.downloadAction);
					return '<article class="attachment-item">' +
						'<div class="attachment-item__summary">' +
							'<strong>' + escapeHtml(att.filename) + '</strong>' +
							'<small>' + escapeHtml(att.content_type) + ' · ' + escapeHtml(formatFileSize(att.size)) + '</small>' +
						'</div>' +
						'<button class="attachment-item__action" type="button" data-attachment-id="' + att.id + '" ' + (btnDisabled ? 'disabled' : '') + '>' +
							escapeHtml(btnLabel) +
						'</button>' +
					'</article>';
				}).join("") + '</div></div>';

			attListEl.querySelectorAll('[data-attachment-id]').forEach(btn => {
				btn.disabled = dlUnavailable || state.downloadingAttachmentId !== "";
				btn.addEventListener("click", () => downloadAttachment(btn.dataset.attachmentId));
			});
		}

		function render() {
			renderAddressPreview();
			renderStatus();
			renderControls();
			renderInbox();
			renderMessage();
		}

		function updateAddressPreview() {
			const clean = sanitizeLocalPart(localPartInput.value);
			if (localPartInput.value !== clean) localPartInput.value = clean;
			renderAddressPreview();
			renderControls();
		}

		/* ========== API CALLS ========== */

		async function fetchEnvelope(url, options) {
			const response = await fetch(url, options);
			const payload = await response.json();
			return { response, payload };
		}

		async function loadAttachmentsForMessage(emailId, tok) {
			const sessionToken = tok || state.sessionToken;
			if (sessionToken !== state.sessionToken || !state.address) return false;

			state.attachmentState = STATE.attachments.loading;
			state.attachmentDetail = "";
			state.attachments = [];
			renderAttachments();

			const { response, payload } = await fetchEnvelope("/inbox/" + encodeURIComponent(emailId) + "/attachments");

			if (sessionToken !== state.sessionToken || !state.address) return false;

			if (!response.ok || !payload.success) {
				const errMsg = payload?.error?.message || VIEW_COPY.attachments.unavailable;
				if (response.status === 404) {
					state.selectedId = "";
					state.messageError = errMsg;
					clearSelectedMessage(STATE.message.failure, STATE.attachments.messageMissing, errMsg);
					setStatus("messageFailure", errMsg);
					return false;
				}
				state.attachmentState = STATE.attachments.unavailable;
				state.attachmentDetail = errMsg;
				return false;
			}

			state.attachments = payload.result;
			state.attachmentDetail = "";
			state.attachmentState = state.attachments.length ? STATE.attachments.available : STATE.attachments.empty;
			return true;
		}

		async function downloadAttachment(attachmentId) {
			if (state.attachmentState === STATE.attachments.unavailable) return;
			const att = state.attachments.find(a => a.id === attachmentId);
			if (!att) return;

			state.downloadingAttachmentId = attachmentId;
			renderAttachments();

			try {
				const response = await fetch("/attachments/" + encodeURIComponent(attachmentId));
				if (!response.ok) {
					let payload = null;
					try { payload = await response.json(); } catch (_e) { payload = null; }
					const errMsg = payload?.error?.message || VIEW_COPY.attachments.unavailable;
					if (response.status === 404 && state.selectedId) {
						state.downloadingAttachmentId = "";
						await openMessage(state.selectedId, false);
						return;
					}
					state.attachmentState = STATE.attachments.unavailable;
					state.attachmentDetail = errMsg;
					renderAttachments();
					return;
				}
				const blob = await response.blob();
				const blobUrl = URL.createObjectURL(blob);
				const link = document.createElement("a");
				link.href = blobUrl;
				link.download = att.filename;
				link.style.display = "none";
				document.body.appendChild(link);
				link.click();
				link.remove();
				setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
				state.attachmentState = STATE.attachments.available;
				state.attachmentDetail = "";
			} catch (error) {
				state.attachmentState = STATE.attachments.unavailable;
				state.attachmentDetail = error instanceof Error ? error.message : VIEW_COPY.attachments.unavailable;
			} finally {
				state.downloadingAttachmentId = "";
				renderAttachments();
			}
		}

		async function refreshInbox(selectNewest, tok) {
			const sessionToken = tok || state.sessionToken;
			if (!state.address || sessionToken !== state.sessionToken) return;

			const address = state.address;
			state.mailboxState = STATE.mailbox.active;
			state.inboxState = STATE.inbox.loading;
			state.inboxError = "";
			setStatus("inboxLoading");
			showLoading();
			render();

			try {
				const { response, payload } = await fetchEnvelope("/emails/" + encodeURIComponent(address));
				if (sessionToken !== state.sessionToken || state.address !== address) return;

				if (!response.ok || !payload.success) {
					state.inboxState = STATE.inbox.failure;
					state.inboxError = payload?.error?.message || VIEW_COPY.inbox.failureBody;
					setStatus("inboxFailure", payload?.error?.message || STATUS_COPY.inboxFailureFallback);
					hideLoading();
					render();
					return;
				}

				state.emails = payload.result;
				state.inboxState = state.emails.length ? STATE.inbox.populated : STATE.inbox.empty;
				syncSelection(selectNewest);
				hideLoading();
				render();

				if (state.selectedId) {
					await openMessage(state.selectedId, false, sessionToken);
					return;
				}
				clearSelectedMessage(STATE.message.idle, STATE.attachments.idle);
				setStatus("synced", new Date().toLocaleTimeString());
				render();
			} catch (error) {
				if (sessionToken !== state.sessionToken || state.address !== address) return;
				state.inboxState = STATE.inbox.failure;
				state.inboxError = error instanceof Error ? error.message : VIEW_COPY.inbox.failureBody;
				setStatus("inboxFailure", state.inboxError || STATUS_COPY.inboxFailureFallback);
				hideLoading();
				render();
			}
		}

		async function openMessage(id, rerenderInbox, tok) {
			const sessionToken = tok || state.sessionToken;
			if (!state.address || sessionToken !== state.sessionToken) return;

			state.selectedId = id;
			state.messageError = "";
			state.messageState = STATE.message.loading;
			resetAttachments(STATE.attachments.idle);
			state.selectedEmail = null;
			setStatus("messageLoading");
			if (rerenderInbox !== false) render();

			try {
				const { response, payload } = await fetchEnvelope("/inbox/" + encodeURIComponent(id));
				if (sessionToken !== state.sessionToken || !state.address) return;

				if (!response.ok || !payload.success) {
					const errMsg = payload?.error?.message || STATUS_COPY.messageFailureFallback;
					clearSelectedMessage(STATE.message.failure, response.status === 404 ? STATE.attachments.messageMissing : STATE.attachments.unavailable, errMsg);
					state.messageError = errMsg;
					setStatus("messageFailure", errMsg);
					render();
					return;
				}

				state.selectedEmail = payload.result;
				state.messageState = STATE.message.selected;

				if (payload.result.has_attachments && payload.result.attachment_count > 0) {
					const loaded = await loadAttachmentsForMessage(id, sessionToken);
					if (sessionToken !== state.sessionToken || !state.address) return;
					if (!loaded) { render(); return; }
				} else {
					resetAttachments(STATE.attachments.empty);
				}

				setStatus("synced", new Date().toLocaleTimeString());
				render();
			} catch (error) {
				if (sessionToken !== state.sessionToken || !state.address) return;
				clearSelectedMessage(STATE.message.failure, STATE.attachments.unavailable, error instanceof Error ? error.message : STATUS_COPY.messageFailureFallback);
				state.messageError = error instanceof Error ? error.message : STATUS_COPY.messageFailureFallback;
				setStatus("messageFailure", state.messageError || STATUS_COPY.messageFailureFallback);
				render();
			}
		}

		async function openInbox() {
			const address = buildAddress();
			if (!address) {
				setStatus("invalidAddress");
				render();
				return;
			}

			stopPolling();
			state.sessionToken += 1;
			state.address = address;
			state.clearedAddress = "";
			state.emails = [];
			state.selectedId = "";
			state.inboxError = "";
			state.messageError = "";
			state.mailboxState = STATE.mailbox.active;
			state.inboxState = STATE.inbox.loading;
			clearSelectedMessage(STATE.message.idle, STATE.attachments.idle);
			setStatus("openingMailbox");
			render();

			const sessionToken = state.sessionToken;
			state.timer = setInterval(() => refreshInbox(false, sessionToken), 15000);
			await refreshInbox(true, sessionToken);
		}

		async function clearInbox() {
			if (!state.address || !state.emails.length) return;
			if (!confirm("Delete all " + state.emails.length + " emails?")) return;

			try {
				const { response, payload } = await fetchEnvelope("/emails/" + encodeURIComponent(state.address), { method: "DELETE" });
				if (!response.ok || !payload.success) {
					setStatus("clearFailure", payload?.error?.message || STATUS_COPY.clearFailureFallback);
					render();
					return;
				}
				state.clearedAddress = state.address;
				state.address = "";
				state.emails = [];
				state.selectedId = "";
				state.selectedEmail = null;
				state.inboxError = "";
				state.messageError = "";
				state.mailboxState = STATE.mailbox.cleared;
				state.inboxState = STATE.inbox.idle;
				clearSelectedMessage(STATE.message.idle, STATE.attachments.mailboxCleared);
				setStatus("cleared");
				stopPolling();
				render();
			} catch (error) {
				setStatus("clearFailure", error instanceof Error ? error.message : STATUS_COPY.clearFailureFallback);
				render();
			}
		}

		async function copyAddress() {
			const address = buildAddress() || state.address;
			if (!address) {
				setStatus("copyMissing");
				render();
				return;
			}
			try {
				await navigator.clipboard.writeText(address);
				setStatus("copied");
			} catch (error) {
				setStatus("copyFailure", error instanceof Error ? error.message : STATUS_COPY.copyFailure);
			}
			render();
		}

		/* ========== EVENT LISTENERS ========== */

			openBtn.addEventListener("click", openInbox);
			copyBtn.addEventListener("click", copyAddress);
			refreshBtn.addEventListener("click", () => refreshInbox(false));
			deleteAllBtn.addEventListener("click", clearInbox);
			localPartInput.addEventListener("input", updateAddressPreview);
			domainSelect.addEventListener("change", updateAddressPreview);

			/* ========== INIT ========== */

		renderDomains();
		renderSuggestions();
		localPartInput.value = randomLocalPart();
		render();
	`;
}
