<!DOCTYPE html>
<html lang="uz" data-theme="dark">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title><?= htmlspecialchars($title ?? 'dummy.uz') ?></title>
<meta name="description" content="dummy.uz — O'zbek developerlar uchun Mock API platformasi">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">

<!-- Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">

<!-- Tailwind CSS + DaisyUI via CDN -->
<link href="https://cdn.jsdelivr.net/npm/daisyui@4.12.10/dist/full.min.css" rel="stylesheet" type="text/css" />
<script src="https://cdn.tailwindcss.com"></script>

<!-- Prism.js for code highlighting -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/themes/prism-tomorrow.min.css">
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/prism.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/prism-json.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/prismjs@1.29.0/components/prism-bash.min.js" defer></script>

<script>
tailwind.config = {
    darkMode: ['class', '[data-theme="dark"]'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Space Grotesk', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            colors: {
                brand: {
                    50: '#eefff4',
                    100: '#d7ffe8',
                    200: '#b2ffd1',
                    300: '#78fdb0',
                    400: '#38f285',
                    500: '#0fd967',
                    600: '#05b34e',
                    700: '#068c40',
                    800: '#0a6d35',
                    900: '#0a5a2d',
                    950: '#022e17',
                },
            },
            animation: {
                'fade-in': 'fadeIn .3s ease forwards',
                'slide-up': 'slideUp .4s ease forwards',
                'pulse-slow': 'pulse 3s infinite',
            },
            keyframes: {
                fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
                slideUp: { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
            }
        }
    }
}
</script>

<style>
:root {
    --brand: #0fd967;
    --brand-dim: #05b34e;
    --font-sans: 'Space Grotesk', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
}
* { font-family: var(--font-sans); }
code, pre, .mono { font-family: var(--font-mono) !important; }

/* Custom scrollbar */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #2a2a3e; border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--brand); }

/* Page transitions */
.page-enter { animation: slideUp .35s ease forwards; }

/* Brand glow */
.glow { box-shadow: 0 0 24px rgba(15, 217, 103, 0.25); }
.glow-sm { box-shadow: 0 0 12px rgba(15, 217, 103, 0.18); }

/* Gradient text */
.gradient-text {
    background: linear-gradient(135deg, #0fd967 0%, #00d4ff 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

/* Noise overlay for cards */
.noise::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
    border-radius: inherit;
    pointer-events: none;
    z-index: 0;
}

/* Loading spinner */
.spinner {
    width: 20px; height: 20px;
    border: 2px solid rgba(15,217,103,0.2);
    border-top-color: var(--brand);
    border-radius: 50%;
    animation: spin .7s linear infinite;
    display: inline-block;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* Toast */
#toast-container { position: fixed; bottom: 24px; right: 24px; z-index: 9999; display: flex; flex-direction: column; gap: 10px; }
.toast-msg { padding: 14px 20px; border-radius: 12px; font-size: 14px; font-weight: 500; max-width: 360px; animation: slideUp .3s ease; display: flex; align-items: center; gap: 10px; border: 1px solid transparent; }
.toast-success { background: #0a2218; color: #0fd967; border-color: #0fd96740; }
.toast-error { background: #1f0a0a; color: #f87171; border-color: #f8717140; }
.toast-info { background: #0a1220; color: #60a5fa; border-color: #60a5fa40; }

/* Method badges */
.method-get    { background:#0a2a1a; color:#0fd967; border:1px solid #0fd96730; }
.method-post   { background:#1a2a0a; color:#a3e635; border:1px solid #a3e63530; }
.method-put    { background:#2a1a0a; color:#fb923c; border:1px solid #fb923c30; }
.method-delete { background:#2a0a0a; color:#f87171; border:1px solid #f8717130; }
.method-patch  { background:#1a0a2a; color:#c084fc; border:1px solid #c084fc30; }
</style>
</head>
<body class="bg-base-300 min-h-screen text-base-content antialiased">

<div id="app">
    <!-- Pages rendered here by JS SPA router -->
    <div id="page-content"></div>
</div>

<!-- Toast Container -->
<div id="toast-container"></div>

<!-- Page data passed from PHP -->
<script>
window.__INITIAL_PAGE__ = '<?= $page ?? 'home' ?>';
window.__APP_URL__ = '<?= rtrim($_ENV['APP_URL'] ?? '', '/') ?>';
</script>

<!-- Main App JS -->
<script src="/assets/js/app.js?time=<?=time()?>"></script>
</body>
</html>
