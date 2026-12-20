.container {
  width: 100%;
  max-width: 720px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
  padding-bottom: 16px;
}

header h1 {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -0.02em;
}

header span {
  font-size: 12px;
  color: var(--text-dim);
  font-family: var(--font-mono);
}

/* Dropzone */
.dropzone {
  background: var(--surface);
  border: 1px dashed var(--border-strong);
  border-radius: var(--radius-lg);
  padding: 36px 20px;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.dropzone:hover,
.dropzone.dragover {
  border-color: var(--text-muted);
  background: var(--surface-hover);
}

.dropzone input {
  display: none;
}

.dropzone-title {
  font-weight: 500;
  color: var(--text);
  margin-bottom: 4px;
}

.dropzone-sub {
  font-size: 12px;
  color: var(--text-dim);
}

.file-info {
  display: none;
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
  justify-content: center;
  gap: 16px;
  flex-wrap: wrap;
}

.file-info.active {
  display: flex;
}

/* Panel & Form */
.panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

@media (max-width: 600px) {
  .grid-3 {
    grid-template-columns: 1fr;
  }
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
}

.field input,
.field select {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 8px 10px;
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 13px;
  outline: none;
  transition: border-color 0.15s ease;
}

.field input:focus,
.field select:focus {
  border-color: var(--text-muted);
}

.quick-versions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.quick-versions span {
  font-size: 11px;
  color: var(--text-dim);
  margin-right: 4px;
}

.chip {
  background: transparent;
  border: 1px solid var(--border);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s, background 0.15s;
}

.chip:hover {
  border-color: var(--border-strong);
  color: var(--text);
  background: var(--surface-hover);
}

/* Buttons */
.btn {
  background: var(--accent);
  color: var(--accent-text);
  border: none;
  border-radius: var(--radius-md);
  padding: 10px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s ease;
  width: 100%;
}

.btn:hover:not(:disabled) {
  opacity: 0.9;
}

.btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.btn-secondary {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border-strong);
  width: auto;
  padding: 6px 12px;
}

.btn-secondary:hover:not(:disabled) {
  background: var(--surface-hover);
  opacity: 1;
}

/* Progress */
.progress-wrap {
  display: none;
  flex-direction: column;
  gap: 8px;
}

.progress-wrap.active {
  display: flex;
}

.progress-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}

.progress-bar {
  width: 100%;
  height: 4px;
  background: var(--bg);
  border-radius: 2px;
  overflow: hidden;
  border: 1px solid var(--border);
}

.progress-fill {
  height: 100%;
  width: 0%;
  background: var(--text);
  transition: width 0.2s ease;
}

/* Results Table */
.results-section {
  display: none;
  flex-direction: column;
  gap: 12px;
}

.results-section.active {
  display: flex;
}

.stats-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
}

.tabs {
  display: flex;
  gap: 4px;
}

.tab {
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-muted);
  font-size: 12px;
  padding: 4px 10px;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.tab.active {
  background: var(--surface-hover);
  border-color: var(--border);
  color: var(--text);
}

.table-wrap {
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  overflow: hidden;
  max-height: 360px;
  overflow-y: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

thead {
  background: var(--bg);
  position: sticky;
  top: 0;
  z-index: 1;
}

th {
  text-align: left;
  padding: 8px 12px;
  font-weight: 500;
  color: var(--text-dim);
  border-bottom: 1px solid var(--border);
}

td {
  padding: 8px 12px;
  border-bottom: 1px solid var(--border);
  color: var(--text-muted);
  font-family: var(--font-mono);
}

tr:last-child td {
  border-bottom: none;
}

.mod-name {
  color: var(--text);
  font-family: var(--font-sans);
  font-weight: 500;
}

.badge {
  display: inline-block;
  padding: 2px 6px;
  border-radius: var(--radius-sm);
  font-size: 11px;
  font-weight: 500;
  font-family: var(--font-mono);
}

.badge-ok { color: var(--ok); background: var(--ok-bg); }
.badge-err { color: var(--err); background: var(--err-bg); }
.badge-warn { color: var(--warn); background: var(--warn-bg); }

/* Notice & Log */
.notice {
  font-size: 12px;
  color: var(--warn);
  background: var(--warn-bg);
  border: 1px solid rgba(234, 179, 8, 0.25);
  padding: 10px 12px;
  border-radius: var(--radius-md);
  display: none;
}

.notice.active {
  display: block;
}

details {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

summary {
  padding: 10px 14px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-muted);
  cursor: pointer;
  user-select: none;
  list-style: none;
}

summary::-webkit-details-marker {
  display: none;
}

summary:hover {
  color: var(--text);
}

.log-box {
  border-top: 1px solid var(--border);
  background: var(--bg);
  padding: 12px 14px;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-muted);
  max-height: 180px;
  overflow-y: auto;
  white-space: pre-wrap;
  line-height: 1.6;
}

footer {
  font-size: 12px;
  color: var(--text-dim);
  text-align: center;
  margin-top: 8px;
}
