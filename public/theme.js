/* Dark / light theme toggle. Saves the choice in localStorage ('qa-theme'),
   and follows the system setting until the user picks one manually. */
(function () {
    var KEY = 'qa-theme';
    var root = document.documentElement;

    function stored() {
        try { var t = localStorage.getItem(KEY); return (t === 'dark' || t === 'light') ? t : null; } catch (e) { return null; }
    }
    function systemTheme() {
        return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    function apply(theme) {
        root.setAttribute('data-theme', theme);
        var btn = document.getElementById('themeToggle');
        if (btn) {
            var next = theme === 'dark' ? 'light' : 'dark';
            btn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
            btn.setAttribute('title', 'Switch to ' + next + ' mode');
        }
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', theme === 'dark' ? '#14110e' : '#f4efe4');
    }

    apply(stored() || systemTheme());

    document.addEventListener('DOMContentLoaded', function () {
        apply(root.getAttribute('data-theme') || 'light');
        var btn = document.getElementById('themeToggle');
        if (!btn) return;
        btn.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            apply(next);
            try { localStorage.setItem(KEY, next); } catch (e) { /* private mode */ }
        });
    });

    if (window.matchMedia) {
        var mq = matchMedia('(prefers-color-scheme: dark)');
        var onChange = function (e) { if (!stored()) apply(e.matches ? 'dark' : 'light'); };
        if (mq.addEventListener) mq.addEventListener('change', onChange);
        else if (mq.addListener) mq.addListener(onChange);
    }
})();
