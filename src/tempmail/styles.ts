export const tempmailPageStyles = `
	:root {
		color-scheme: dark;
		--bg: #0b0b14;
		--surface: #161625;
		--surface2: #1e1e32;
		--surface3: #282845;
		--border: #3a3a5c;
		--border-w: 3px;
		--text: #e8e8f0;
		--text2: #9898b8;
		--text3: #6868a8;
		--purple: #a855f7;
		--purple-dim: #7c3aed;
		--purple-glow: rgba(168, 85, 247, 0.25);
		--pink: #f472b6;
		--blue: #38bdf8;
		--cyan: #22d3ee;
		--green: #4ade80;
		--yellow: #facc15;
		--orange: #fb923c;
		--red: #f87171;
		--shadow: 5px 5px 0 rgba(0, 0, 0, 0.5);
		--shadow-sm: 3px 3px 0 rgba(0, 0, 0, 0.5);
		--radius: 14px;
		--radius-sm: 10px;
		--radius-pill: 999px;
		--font: "Space Grotesk", sans-serif;
		--mono: "JetBrains Mono", monospace;
		--transition: 150ms ease;
	}

	* { box-sizing: border-box; margin: 0; padding: 0; }
	html, body { min-height: 100%; }

	body {
		font-family: var(--font);
		background: var(--bg);
		color: var(--text);
		overflow-y: auto;
		overflow-x: hidden;
	}

	a { color: inherit; text-decoration: none; }
	button, input, select { font: inherit; }

	/* ===== LOADING BAR ===== */
	.gm-loading-bar {
		position: fixed;
		top: 0;
		left: 0;
		height: 3px;
		background: linear-gradient(90deg, var(--purple), var(--pink), var(--blue));
		z-index: 9999;
		transition: width 0.3s;
		border-radius: 0 3px 3px 0;
	}

	/* ===== HEADER ===== */
	.gm-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px 28px;
		border-bottom: var(--border-w) solid var(--border);
		background: var(--surface);
	}

	.gm-header-brand {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.gm-header-icon {
		background: var(--purple);
		border: var(--border-w) solid var(--purple-dim);
		border-radius: var(--radius-sm);
		padding: 6px 8px;
		font-size: 20px;
		box-shadow: var(--shadow-sm);
	}

	.gm-header-title {
		font-size: 22px;
		font-weight: 800;
		letter-spacing: -0.5px;
		color: var(--text);
	}

	.gm-version-pill {
		font-size: 11px;
		font-weight: 600;
		background: var(--surface2);
		color: var(--text2);
		padding: 3px 8px;
		border-radius: 6px;
		border: 2px solid var(--border);
		margin-left: 6px;
	}

	.gm-status-pill {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 13px;
		color: var(--text2);
		font-weight: 500;
	}

	.gm-status-dot {
		width: 9px;
		height: 9px;
		border-radius: 50%;
		background: var(--green);
		box-shadow: 0 0 8px var(--green);
		animation: gm-pulse 2s infinite;
	}

	@keyframes gm-pulse {
		0%, 100% { opacity: 1; }
		50% { opacity: 0.4; }
	}

	/* ===== SOURCE BAR ===== */
	.gm-source-bar {
		display: flex;
		justify-content: center;
		padding: 10px 28px;
		border-bottom: var(--border-w) solid var(--border);
		background: var(--surface);
	}

	.gm-source-btn {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 20px;
		background: var(--purple-dim);
		border: var(--border-w) solid var(--purple);
		border-radius: var(--radius-sm);
		color: #fff;
		font-family: var(--font);
		font-size: 13px;
		font-weight: 700;
		cursor: pointer;
		box-shadow: var(--shadow-sm);
		transition: all var(--transition);
		text-decoration: none;
	}

	.gm-source-btn:hover {
		background: var(--purple);
	}

	.gm-source-btn:active {
		transform: translate(3px, 3px);
		box-shadow: none;
	}

	.gm-source-btn .ver {
		background: rgba(255, 255, 255, 0.15);
		padding: 2px 8px;
		border-radius: 5px;
		font-size: 11px;
	}

	/* ===== HERO ===== */
	.gm-hero {
		text-align: center;
		padding: 48px 28px 36px;
		background:
			radial-gradient(ellipse at 30% 0%, rgba(168, 85, 247, 0.12) 0%, transparent 60%),
			radial-gradient(ellipse at 70% 0%, rgba(56, 189, 248, 0.08) 0%, transparent 60%),
			var(--bg);
	}

	.gm-hero-title {
		font-size: clamp(32px, 6vw, 48px);
		font-weight: 800;
		letter-spacing: -1px;
		background: linear-gradient(135deg, var(--purple), var(--pink), var(--blue));
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip:text;
		margin-bottom: 10px;
	}

	.gm-hero-copy {
		font-size: 15px;
		color: var(--text2);
		max-width: 520px;
		margin: 0 auto;
		line-height: 1.6;
	}

	/* ===== GENERATOR ===== */
	.gm-input-section {
		max-width: 620px;
		margin: 0 auto;
		padding: 0 28px;
	}

	.gm-input-shell {
		display: flex;
		align-items: stretch;
		background: var(--surface);
		border: var(--border-w) solid var(--border);
		border-radius: var(--radius);
		box-shadow: var(--shadow);
		overflow: hidden;
	}

	.gm-username-input {
		flex: 1;
		padding: 14px 18px;
		font-family: var(--mono);
		font-size: 15px;
		font-weight: 500;
		background: transparent;
		border: none;
		outline: none;
		color: var(--text);
		min-width: 0;
	}

	.gm-username-input::placeholder {
		color: var(--text2);
	}

	.gm-select-wrap {
		position: relative;
		border-left: var(--border-w) solid var(--border);
		background: var(--surface2);
	}

	.gm-domain-select {
		appearance: none;
		padding: 14px 34px 14px 14px;
		font-family: var(--mono);
		font-size: 14px;
		font-weight: 600;
		background: transparent;
		border: none;
		outline: none;
		color: var(--cyan);
		cursor: pointer;
		width: 100%;
	}

	.gm-select-caret {
		pointer-events: none;
		position: absolute;
		inset-block: 0;
		right: 0;
		display: flex;
		align-items: center;
		padding-inline: 10px;
		color: var(--text2);
		font-size: 13px;
		font-weight: 700;
	}

	.gm-generate-btn {
		padding: 14px 24px;
		background: var(--purple);
		border: none;
		border-left: var(--border-w) solid var(--purple-dim);
		color: #fff;
		font-family: var(--font);
		font-size: 15px;
		font-weight: 700;
		cursor: pointer;
		display: flex;
		align-items: center;
		gap: 8px;
		transition: background var(--transition);
		white-space: nowrap;
	}

	.gm-generate-btn:hover {
		background: var(--purple-dim);
	}

	.gm-generate-btn:active {
		transform: scale(0.97);
	}

	.gm-generate-btn:disabled {
		opacity: 0.5;
		cursor: not-allowed;
		transform: none;
	}

	/* ===== GENERATED EMAIL ===== */
	.gm-generator-status {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10px;
		margin-top: 16px;
		padding: 0 28px;
	}

	.gm-generator-active-mail {
		font-family: var(--mono);
		font-size: 15px;
		font-weight: 600;
		color: var(--purple);
		background: var(--surface);
		border: var(--border-w) solid var(--border);
		border-radius: var(--radius-sm);
		padding: 8px 16px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 420px;
		box-shadow: var(--shadow-sm);
	}

	.gm-generator-active-mail[data-state="active"] {
		border-color: var(--purple);
	}

	.gm-generator-active-mail[data-state="cleared"] {
		border-color: var(--red);
		color: var(--red);
	}

	.gm-generator-status-text {
		font-size: 13px;
		color: var(--text2);
		font-weight: 500;
		text-align: center;
		margin-top: 6px;
		padding: 0 28px;
	}

	.gm-copy-btn {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 8px 18px;
		background: var(--surface2);
		border: var(--border-w) solid var(--border);
		border-radius: var(--radius-sm);
		color: var(--text);
		font-family: var(--font);
		font-size: 13px;
		font-weight: 600;
		cursor: pointer;
		box-shadow: var(--shadow-sm);
		transition: all var(--transition);
		white-space: nowrap;
	}

	.gm-copy-btn:hover {
		background: var(--surface3);
	}

	.gm-copy-btn:active {
		transform: translate(2px, 2px);
		box-shadow: none;
	}

	.gm-copy-btn:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}

	.gm-copy-btn[data-copied] {
		border-color: var(--green);
		color: var(--green);
	}

	.gm-hidden-hooks,
	.gm-hidden-meta {
		display: none;
	}

	/* ===== MAIN GRID ===== */
	.gm-main-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 20px;
		padding: 28px;
		max-width: 1200px;
		margin: 36px auto 0;
	}

	@media (min-width: 860px) {
		.gm-main-grid {
			grid-template-columns: 1fr 1.6fr;
		}
	}

	.gm-main-left,
	.gm-main-right {
		min-width: 0;
	}

	/* ===== PANEL BASE ===== */
	.gm-panel {
		background: var(--surface);
		border: var(--border-w) solid var(--border);
		border-radius: var(--radius);
		box-shadow: var(--shadow);
		display: flex;
		flex-direction: column;
		min-height: 400px;
		max-height: 540px;
	}

	/* ===== INBOX PANEL ===== */
	.gm-inbox-toolbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 16px 20px;
		border-bottom: var(--border-w) solid var(--border);
		background: var(--surface2);
		border-radius: var(--radius) var(--radius) 0 0;
	}

	.gm-inbox-toolbar-main {
		display: flex;
		align-items: center;
		gap: 10px;
		font-size: 16px;
		font-weight: 700;
	}

	.gm-toolbar-icon {
		color: var(--purple);
		font-size: 18px;
	}

	.gm-toolbar-count {
		font-size: 12px;
		font-weight: 700;
		background: var(--purple);
		color: #fff;
		padding: 2px 10px;
		border-radius: 20px;
	}

	.gm-inbox-header-actions {
		display: flex;
		gap: 6px;
		align-items: center;
	}

	.gm-btn-icon {
		width: 34px;
		height: 34px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--surface3);
		border: 2px solid var(--border);
		border-radius: 8px;
		color: var(--text2);
		font-size: 16px;
		cursor: pointer;
		transition: all var(--transition);
	}

	.gm-btn-icon:hover {
		background: var(--border);
		color: var(--text);
	}

	.gm-btn-icon:active {
		transform: scale(0.93);
	}

	.gm-btn-icon.spinning svg {
		animation: gm-spin 0.6s linear infinite;
	}

	.gm-btn-icon.danger {
		color: var(--red);
	}

	.gm-btn-icon.danger:hover {
		background: var(--red);
		color: #fff;
	}

	@keyframes gm-spin {
		to { transform: rotate(360deg); }
	}

	/* ===== EMAIL LIST ===== */
	.gm-email-list {
		flex: 1;
		overflow-y: auto;
		scrollbar-width: thin;
		scrollbar-color: var(--surface3) transparent;
	}

	.gm-email-list::-webkit-scrollbar {
		width: 6px;
	}

	.gm-email-list::-webkit-scrollbar-track {
		background: transparent;
	}

	.gm-email-list::-webkit-scrollbar-thumb {
		background: var(--surface3);
		border-radius: 3px;
	}

	.gm-email-list[data-state="loading"] .feed-state {
		background: rgba(250, 204, 21, 0.08);
		border: 2px solid rgba(250, 204, 21, 0.2);
	}

	.gm-email-list[data-state="failure"] .feed-state {
		background: rgba(248, 113, 113, 0.08);
		border: 2px solid rgba(248, 113, 113, 0.2);
	}

	.gm-email-list[data-state="empty"] .feed-state {
		background: rgba(56, 189, 248, 0.08);
		border: 2px solid rgba(56, 189, 248, 0.15);
	}

	/* ===== MAIL ITEM ===== */
	.mail-item {
		padding: 14px 20px;
		border-bottom: 2px solid var(--border);
		cursor: pointer;
		transition: all var(--transition);
		position: relative;
	}

	.mail-item:hover {
		background: var(--surface2);
	}

	.mail-item.active,
	.mail-item[data-selected="true"] {
		background: rgba(168, 85, 247, 0.12);
		border-left: 4px solid var(--purple);
	}

	.mail-item__row {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 12px;
	}

	.mail-item__sender {
		max-width: 62%;
		font-size: 13px;
		font-weight: 700;
		color: var(--text);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.mail-item__time {
		font-size: 11px;
		color: var(--text2);
		font-family: var(--mono);
		font-weight: 500;
		white-space: nowrap;
	}

	.mail-item__headline {
		display: flex;
		align-items: center;
		gap: 6px;
		margin-top: 4px;
		min-width: 0;
	}

	.mail-item__subject {
		font-size: 14px;
		font-weight: 600;
		color: var(--text);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.mail-item__attachment {
		flex: 0 0 auto;
		border-radius: 6px;
		padding: 1px 7px;
		font-size: 10px;
		font-weight: 700;
		background: var(--orange);
		color: var(--bg);
	}

	.mail-item__preview {
		font-size: 13px;
		font-weight: 500;
		color: var(--text2);
		line-height: 1.5;
		margin-top: 6px;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
	}

	/* ===== FEED STATE ===== */
	.feed-state,
	.feed-banner {
		padding: 20px;
		border-radius: var(--radius-sm);
		display: grid;
		gap: 8px;
		margin: 16px;
	}

	.feed-state strong,
	.feed-banner strong {
		font-size: 14px;
		font-weight: 700;
		color: var(--text);
	}

	.feed-state small,
	.feed-banner small {
		font-size: 13px;
		color: var(--text2);
		line-height: 1.5;
	}

	.feed-state--idle {
		background: rgba(168, 85, 247, 0.06);
		border: 2px solid rgba(168, 85, 247, 0.12);
	}

	.feed-state--loading {
		background: rgba(250, 204, 21, 0.08);
		border: 2px solid rgba(250, 204, 21, 0.2);
	}

	.feed-state--empty {
		background: rgba(56, 189, 248, 0.06);
		border: 2px solid rgba(56, 189, 248, 0.12);
	}

	.feed-state--failure,
	.feed-banner {
		background: rgba(248, 113, 113, 0.08);
		border: 2px solid rgba(248, 113, 113, 0.2);
	}

	.feed-state--populated {
		background: rgba(168, 85, 247, 0.06);
		border: 2px solid rgba(168, 85, 247, 0.12);
	}

	/* ===== READER PANEL ===== */
	.gm-reader-panel {
		position: relative;
		max-height: none;
		min-height: 640px;
	}

	.gm-reader-empty-state,
	#viewerBody {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 28px;
		gap: 12px;
	}

	.gm-reader-empty-icon {
		width: 100px;
		height: 100px;
		background: var(--surface2);
		border: var(--border-w) solid var(--border);
		border-radius: var(--radius);
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 44px;
		box-shadow: var(--shadow-sm);
	}

	.gm-reader-empty-title {
		font-size: 17px;
		font-weight: 700;
		color: var(--text);
	}

	.gm-reader-empty-copy {
		font-size: 13px;
		color: var(--text2);
		max-width: 300px;
	}

	#viewerBody[data-state="selected"] {
		align-items: stretch;
		justify-content: flex-start;
		text-align: left;
		background: var(--surface);
		padding: 0;
		overflow: auto;
	}

	/* ===== VIEWER EMAIL CONTENT ===== */
	.viewer-meta {
		padding: 28px 30px 24px;
		border-bottom: var(--border-w) solid var(--border);
		background: var(--surface2);
	}

	.viewer-mail-head {
		display: grid;
		gap: 14px;
	}

	.viewer-mail-kicker {
		font-size: 11px;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--orange);
	}

	.viewer-mail-subject {
		font-size: 22px;
		font-weight: 800;
		line-height: 1.25;
		color: var(--text);
	}

	.viewer-mail-from {
		font-size: 14px;
		color: var(--text2);
		line-height: 1.6;
	}

	.viewer-mail-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 14px 18px;
		margin-top: 4px;
	}

	.viewer-mail-row {
		display: grid;
		gap: 6px;
		padding: 14px 16px;
		background: rgba(255, 255, 255, 0.72);
		border: 2px solid var(--border);
		border-radius: var(--radius-sm);
		box-shadow: var(--shadow-sm);
	}

	.viewer-mail-row--wide {
		grid-column: 1 / -1;
	}

	.viewer-mail-row span {
		font-size: 11px;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text2);
	}

	.viewer-mail-row strong {
		font-size: 14px;
		font-weight: 600;
		color: var(--text);
		word-break: break-word;
		line-height: 1.55;
	}

	.viewer-body-content {
		flex: 1;
		padding: 24px 30px 30px;
		overflow: visible;
		min-width: 0;
	}

	.viewer-body-content .nb-mail-detail {
		align-items: stretch;
		justify-items: stretch;
	}

	#viewerBody iframe {
		width: 100%;
		min-height: 340px;
		display: block;
		border: 2px solid var(--border);
		border-radius: var(--radius-sm);
		background: #fff;
		overflow: hidden;
	}

	.viewer-body-shell {
		padding: 24px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
		text-align: center;
		flex: 1;
		justify-content: center;
	}

	.nb-empty-icon {
		font-size: 40px;
	}

	.nb-empty-title {
		font-size: 16px;
		font-weight: 700;
		color: var(--text);
	}

	.nb-empty-sub {
		font-size: 13px;
		color: var(--text2);
	}

	.nb-mail-detail {
		width: 100%;
		display: grid;
		gap: 0;
		padding: 0;
		justify-items: stretch;
	}

	/* ===== ATTACHMENTS ===== */
	.gm-attachments-panel {
		border-top: var(--border-w) solid var(--border);
		padding: 14px 22px;
		display: grid;
		gap: 10px;
		background: var(--surface2);
	}

	.gm-attachments-head {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 13px;
		font-weight: 700;
		color: var(--text);
	}

	.gm-attachments-head small {
		font-size: 12px;
		color: var(--text2);
		font-weight: 500;
	}

	.attachment-items {
		display: grid;
		gap: 8px;
	}

	.attachment-item {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: 8px;
		padding: 10px 14px;
		background: var(--surface);
		border: 2px solid var(--border);
		border-radius: var(--radius-sm);
	}

	.attachment-item__summary {
		display: grid;
		gap: 2px;
	}

	.attachment-item__summary strong {
		font-size: 13px;
		font-weight: 700;
		color: var(--text);
	}

	.attachment-item__summary small {
		font-size: 11px;
		color: var(--text2);
	}

	.attachment-item__action {
		padding: 6px 14px;
		background: linear-gradient(135deg, var(--orange), var(--pink));
		border: 2px solid var(--orange);
		border-radius: 8px;
		color: #fff;
		font-family: var(--font);
		font-size: 12px;
		font-weight: 700;
		cursor: pointer;
		box-shadow: 2px 2px 0 rgba(0, 0, 0, 0.3);
		transition: all var(--transition);
		white-space: nowrap;
	}

	.attachment-item__action:hover:not([disabled]) {
		opacity: 0.9;
	}

	.attachment-item__action:active:not([disabled]) {
		transform: translate(2px, 2px);
		box-shadow: none;
	}

	.attachment-item__action[disabled],
	button[disabled] {
		opacity: 0.4;
		cursor: not-allowed;
		transform: none;
		box-shadow: none;
	}

	.attachment-warning {
		padding: 10px 14px;
		border-radius: var(--radius-sm);
		background: rgba(248, 113, 113, 0.08);
		border: 2px solid rgba(248, 113, 113, 0.2);
	}

	.attachment-warning strong {
		font-size: 13px;
		font-weight: 700;
		color: var(--text);
	}

	.attachment-warning small {
		font-size: 12px;
		color: var(--text2);
	}

	/* ===== FOOTER ===== */
	.gm-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 20px 28px;
		margin-top: 40px;
		border-top: var(--border-w) solid var(--border);
		font-size: 13px;
		color: var(--text2);
		flex-wrap: wrap;
		gap: 12px;
	}

	.gm-footer-links {
		display: flex;
		gap: 16px;
		align-items: center;
	}

	.gm-footer a {
		color: var(--purple);
		text-decoration: none;
		font-weight: 600;
	}

	.gm-footer a:hover {
		text-decoration: underline;
	}

	.gm-footer-domains {
		font-size: 12px;
		color: var(--text2);
		font-family: var(--mono);
	}

	/* ===== SCROLLBAR ===== */
	::-webkit-scrollbar {
		width: 12px;
		height: 12px;
	}

	::-webkit-scrollbar-track {
		background: transparent;
	}

	::-webkit-scrollbar-thumb {
		background: rgba(168, 85, 247, 0.3);
		border-radius: 999px;
		border: 3px solid transparent;
		background-clip: padding-box;
	}

	/* ===== FOCUS ===== */
	button:focus-visible,
	input:focus-visible,
	select:focus-visible,
	a:focus-visible {
		outline: 3px solid rgba(168, 85, 247, 0.5);
		outline-offset: 2px;
	}

	/* ===== RESPONSIVE ===== */
	@media (max-width: 767px) {
		.gm-input-shell {
			flex-wrap: wrap;
		}
		.gm-select-wrap {
			flex: 1;
		}
		.gm-generate-btn {
			width: 100%;
			justify-content: center;
		}
		.gm-panel {
			min-height: 350px;
			max-height: none;
		}
		.gm-generator-active-mail {
			max-width: 220px;
		}
		.gm-footer {
			flex-direction: column;
			align-items: flex-start;
		}
		.viewer-mail-grid {
			grid-template-columns: 1fr;
		}
		.viewer-meta {
			padding: 22px 18px 18px;
		}
		.viewer-body-content {
			padding: 18px;
		}
		.attachment-item {
			grid-template-columns: 1fr;
		}
	}
`;
