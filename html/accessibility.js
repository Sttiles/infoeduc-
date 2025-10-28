// accessibility.js - Controles de Acessibilidade e Temas

class AccessibilityManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'noturno';
        this.currentFontSize = localStorage.getItem('fontSize') || 'normal';
        this.highContrast = localStorage.getItem('highContrast') === 'true';
        
        this.init();
    }

    init() {
        this.applyTheme();
        this.applyFontSize();
        this.applyHighContrast();
        this.setupEventListeners();
        this.setupSkipLink();
    }

    setupEventListeners() {
        // Controles de tema
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const theme = e.target.dataset.theme;
                this.setTheme(theme);
            });
        });

        // Controles de fonte
        document.querySelectorAll('.font-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const size = e.target.dataset.size;
                this.setFontSize(size);
            });
        });

        // Alto contraste
        const highContrastToggle = document.querySelector('.high-contrast-toggle input');
        if (highContrastToggle) {
            highContrastToggle.checked = this.highContrast;
            highContrastToggle.addEventListener('change', (e) => {
                this.setHighContrast(e.target.checked);
            });
        }

        // Teclas de atalho
        document.addEventListener('keydown', (e) => {
            // Alt + 1 - Ir para conteúdo principal
            if (e.altKey && e.key === '1') {
                e.preventDefault();
                this.focusMainContent();
            }

            // Alt + 2 - Alternar tema
            if (e.altKey && e.key === '2') {
                e.preventDefault();
                this.toggleTheme();
            }

            // Alt + 3 - Alternar alto contraste
            if (e.altKey && e.key === '3') {
                e.preventDefault();
                this.toggleHighContrast();
            }
        });
    }

    setTheme(theme) {
        this.currentTheme = theme;
        localStorage.setItem('theme', theme);
        this.applyTheme();
        this.updateActiveThemeButton(theme);
    }

    setFontSize(size) {
        this.currentFontSize = size;
        localStorage.setItem('fontSize', size);
        this.applyFontSize();
        this.updateActiveFontButton(size);
    }

    setHighContrast(enabled) {
        this.highContrast = enabled;
        localStorage.setItem('highContrast', enabled);
        this.applyHighContrast();
    }

    applyTheme() {
        document.documentElement.setAttribute('data-tema', this.currentTheme);
        
        // Atualizar meta tag para tema
        const themeColor = this.currentTheme === 'claro' ? '#f8f9fa' : '#0a0a0a';
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (!metaThemeColor) {
            metaThemeColor = document.createElement('meta');
            metaThemeColor.name = 'theme-color';
            document.head.appendChild(metaThemeColor);
        }
        metaThemeColor.content = themeColor;
    }

    applyFontSize() {
        document.body.className = document.body.className.replace(/\bfonte-(pequena|normal|grande|muito-grande)\b/g, '');
        document.body.classList.add(`fonte-${this.currentFontSize}`);
    }

    applyHighContrast() {
        if (this.highContrast) {
            document.documentElement.setAttribute('data-tema', 'alto-contraste');
        } else {
            document.documentElement.setAttribute('data-tema', this.currentTheme);
        }
    }

    updateActiveThemeButton(theme) {
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === theme);
        });
    }

    updateActiveFontButton(size) {
        document.querySelectorAll('.font-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.size === size);
        });
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'noturno' ? 'claro' : 'noturno';
        this.setTheme(newTheme);
    }

    toggleHighContrast() {
        this.setHighContrast(!this.highContrast);
    }

    focusMainContent() {
        const main = document.querySelector('main') || document.querySelector('.main-content');
        if (main) {
            main.setAttribute('tabindex', '-1');
            main.focus();
        }
    }

    setupSkipLink() {
        // Já implementado no CSS, apenas garantir funcionalidade
        const skipLink = document.querySelector('.skip-link');
        if (skipLink) {
            skipLink.addEventListener('click', (e) => {
                e.preventDefault();
                this.focusMainContent();
            });
        }
    }
}

// Inicializar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    new AccessibilityManager();
});

// Exportar para uso global
window.AccessibilityManager = AccessibilityManager;