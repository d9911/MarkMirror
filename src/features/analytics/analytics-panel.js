// Analytics Panel UI for MarkMirror Mobile
// Displays usage statistics and metrics

import { t, translatePage } from '../../shared/i18n/index.js';

export class AnalyticsPanel {
    constructor(analytics) {
        this.analytics = analytics;
        this.isVisible = false;
        this.updateInterval = null;
    }

    // Create analytics panel HTML
    createPanel() {
        const panel = document.createElement('div');
        panel.id = 'analytics-panel';
        panel.className = 'analytics-panel hidden';
        
        panel.innerHTML = `
            <div class="analytics-content">
                <div class="analytics-header">
                    <h3 data-i18n="analytics"></h3>
                    <div class="analytics-controls">
                        <button id="refresh-analytics" class="btn btn-icon" type="button" data-i18n-title="refresh" data-i18n-aria-label="refresh"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2 6M20 5v6h-6"/></svg></button>
                        <button id="export-analytics" class="btn btn-icon" type="button" data-i18n-title="exportData" data-i18n-aria-label="exportData"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg></button>
                        <button id="clear-analytics" class="btn btn-icon" type="button" data-i18n-title="clearData" data-i18n-aria-label="clearData"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg></button>
                        <button id="close-analytics" class="btn btn-icon" type="button" data-i18n-title="close" data-i18n-aria-label="close"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
                    </div>
                </div>
                
                <div class="analytics-body">
                    <div class="analytics-grid">
                        <!-- Session Info -->
                        <div class="analytics-card">
                            <h4 data-i18n="session"></h4>
                            <div id="session-stats" class="stats-content"></div>
                        </div>
                        
                        <!-- Editing Stats -->
                        <div class="analytics-card">
                            <h4 data-i18n="editing"></h4>
                            <div id="editing-stats" class="stats-content"></div>
                        </div>
                        
                        <!-- Popular Functions -->
                        <div class="analytics-card">
                            <h4 data-i18n="popularActions"></h4>
                            <div id="functions-stats" class="stats-content"></div>
                        </div>
                        
                        <!-- Markdown Usage -->
                        <div class="analytics-card">
                            <h4 data-i18n="markdownUsage"></h4>
                            <div id="markdown-stats" class="stats-content"></div>
                        </div>
                        
                        <!-- Export/Import -->
                        <div class="analytics-card">
                            <h4 data-i18n="files"></h4>
                            <div id="export-stats" class="stats-content"></div>
                        </div>
                        
                        <!-- Real-time Chart -->
                        <div class="analytics-card full-width">
                            <h4 data-i18n="timeline"></h4>
                            <div id="activity-chart" class="chart-container"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        return panel;
    }

    // Show analytics panel
    show() {
        if (!document.getElementById('analytics-panel')) {
            const panel = this.createPanel();
            document.body.appendChild(panel);
            this.setupEventListeners();
        }
        translatePage(document.getElementById('analytics-panel'));
        
        const panel = document.getElementById('analytics-panel');
        panel.classList.remove('hidden');
        this.isVisible = true;
        
        this.updateDisplay();
        this.startAutoUpdate();
    }

    // Hide analytics panel
    hide() {
        const panel = document.getElementById('analytics-panel');
        if (panel) {
            panel.classList.add('hidden');
        }
        this.isVisible = false;
        this.stopAutoUpdate();
    }

    // Setup event listeners
    setupEventListeners() {
        const panel = document.getElementById('analytics-panel');
        
        // Close button
        panel.querySelector('#close-analytics').addEventListener('click', () => {
            this.hide();
        });
        
        // Refresh button
        panel.querySelector('#refresh-analytics').addEventListener('click', () => {
            this.updateDisplay();
            this.analytics.trackFunctionUsage('analytics_refresh');
        });
        
        // Export button
        panel.querySelector('#export-analytics').addEventListener('click', () => {
            this.exportAnalytics();
            this.analytics.trackFunctionUsage('analytics_export');
        });
        
        // Clear button
        panel.querySelector('#clear-analytics').addEventListener('click', () => {
            if (confirm(t('clearDataConfirm'))) {
                this.analytics.clearData();
                this.updateDisplay();
                this.analytics.trackFunctionUsage('analytics_clear');
            }
        });
        
        // Close on outside click
        panel.addEventListener('click', (e) => {
            if (e.target === panel) {
                this.hide();
            }
        });
    }

    // Update display with current data
    updateDisplay() {
        const report = this.analytics.generateReport();
        
        this.updateSessionStats(report.session);
        this.updateEditingStats(report.editing);
        this.updateFunctionsStats(report.usage.popularFunctions);
        this.updateMarkdownStats(report.usage.markdownUsage);
        this.updateExportStats(report.usage);
        this.updateActivityChart();
    }

    // Update session statistics
    updateSessionStats(session) {
        const container = document.getElementById('session-stats');
        if (!container) return;
        
        container.innerHTML = `
            <div class="stat-item">
                <span class="stat-label">${t('duration')}</span>
                <span class="stat-value">${session.duration}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">${t('activeTime')}</span>
                <span class="stat-value">${session.activeTime}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">${t('activity')}</span>
                <span class="stat-value">${session.activePercentage}%</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">${t('events')}</span>
                <span class="stat-value">${session.eventsCount}</span>
            </div>
        `;
    }

    // Update editing statistics
    updateEditingStats(editing) {
        const container = document.getElementById('editing-stats');
        if (!container) return;
        
        container.innerHTML = `
            <div class="stat-item">
                <span class="stat-label">${t('typed')}</span>
                <span class="stat-value">${editing.charactersTyped.toLocaleString()}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">${t('deleted')}</span>
                <span class="stat-value">${editing.charactersDeleted.toLocaleString()}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">${t('net')}</span>
                <span class="stat-value">${editing.netCharacters.toLocaleString()}</span>
            </div>
        `;
    }

    // Update functions statistics
    updateFunctionsStats(functions) {
        const container = document.getElementById('functions-stats');
        if (!container) return;
        
        if (functions.length === 0) {
            container.innerHTML = `<div class="no-data">${t('noData')}</div>`;
            return;
        }
        
        const maxCount = Math.max(...functions.map(f => f.count));
        
        container.innerHTML = functions.map(func => `
            <div class="function-item">
                <div class="function-info">
                    <span class="function-name">${this.formatFunctionName(func.name)}</span>
                    <span class="function-count">${func.count}</span>
                </div>
                <div class="function-bar">
                    <div class="function-progress" style="width: ${(func.count / maxCount) * 100}%"></div>
                </div>
            </div>
        `).join('');
    }

    // Update Markdown statistics
    updateMarkdownStats(markdownUsage) {
        const container = document.getElementById('markdown-stats');
        if (!container) return;
        
        if (markdownUsage.length === 0) {
            container.innerHTML = `<div class="no-data">${t('noData')}</div>`;
            return;
        }
        
        container.innerHTML = markdownUsage.map(item => `
            <div class="markdown-item">
                <div class="markdown-info">
                    <span class="markdown-name">${this.formatMarkdownElement(item.element)}</span>
                    <span class="markdown-count">${item.count}</span>
                </div>
                <div class="markdown-percentage">${Math.round(item.percentage)}%</div>
            </div>
        `).join('');
    }

    // Update export/import statistics
    updateExportStats(usage) {
        const container = document.getElementById('export-stats');
        if (!container) return;
        
        container.innerHTML = `
            <div class="stat-item">
                <span class="stat-label">${t('exportMdCount')}</span>
                <span class="stat-value">${usage.exports.md || 0}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">${t('exportHtmlCount')}</span>
                <span class="stat-value">${usage.exports.html || 0}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">${t('importCount')}</span>
                <span class="stat-value">${usage.imports || 0}</span>
            </div>
        `;
    }

    // Update activity chart (simple text-based chart)
    updateActivityChart() {
        const container = document.getElementById('activity-chart');
        if (!container) return;
        
        const events = this.analytics.events.slice(-20); // Last 20 events
        
        if (events.length === 0) {
            container.innerHTML = `<div class="no-data">${t('noData')}</div>`;
            return;
        }
        
        container.innerHTML = `
            <div class="activity-timeline">
                ${events.map(event => `
                    <div class="activity-event" title="${event.type}">
                        <div class="event-time">${new Date(event.timestamp).toLocaleTimeString()}</div>
                        <div class="event-type">${this.formatEventType(event.type)}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Names for people instead of the internal ones
    formatFunctionName(name) {
        const keys = {
            export_md: 'fnExportMd',
            export_html: 'fnExportHtml',
            import: 'fnImport',
            theme_change: 'fnTheme',
            settings_change: 'fnSettings',
            settings_reset: 'fnReset',
            analytics_open: 'fnAnalytics',
            analytics_hotkey: 'fnAnalytics',
            analytics_refresh: 'refresh',
            analytics_export: 'exportData',
            analytics_clear: 'clearData',
        };
        return keys[name] ? t(keys[name]) : name;
    }

    formatMarkdownElement(element) {
        const keys = {
            headers: 'headings',
            bold: 'elBold',
            italic: 'elItalic',
            code_inline: 'elInlineCode',
            code_blocks: 'elCodeBlocks',
            links: 'links',
            images: 'images',
            lists: 'lists',
            ordered_lists: 'elOrdered',
            tasks: 'tasks',
            tables: 'elTables',
            blockquotes: 'quotes',
            horizontal_rules: 'elRules',
        };
        return keys[element] ? t(keys[element]) : element;
    }

    formatEventType(type) {
        const keys = {
            session_start: 'evStart',
            session_resume: 'evActive',
            session_pause: 'evIdle',
            content_changed: 'evEdit',
            function_used: 'evFunction',
            export: 'evExport',
            import: 'evImport',
            theme_changed: 'evTheme',
            setting_changed: 'evSetting',
            user_inactive: 'evIdle',
            user_active: 'evActive',
        };
        return keys[type] ? t(keys[type]) : type;
    }

    // Export analytics data
    exportAnalytics() {
        const report = this.analytics.generateReport();
        const data = {
            report,
            rawStats: this.analytics.getSessionStats(),
            exportedAt: new Date().toISOString(),
            version: '1.0'
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `markmirror-analytics-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }

    // Start auto-update
    startAutoUpdate() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }
        
        this.updateInterval = setInterval(() => {
            if (this.isVisible) {
                this.updateDisplay();
            }
        }, 5000); // Update every 5 seconds
    }

    // Stop auto-update
    stopAutoUpdate() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }

    // Destroy panel
    destroy() {
        this.stopAutoUpdate();
        const panel = document.getElementById('analytics-panel');
        if (panel) {
            panel.remove();
        }
    }
}
