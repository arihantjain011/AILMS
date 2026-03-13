(function() {
  'use strict';
  
  // Disable F12, Ctrl+Shift+I, Ctrl+U, Ctrl+Shift+C
  document.addEventListener('keydown', function(e) {
    if (e.keyCode == 123 || // F12
        (e.ctrlKey && e.shiftKey && e.keyCode == 73) || // Ctrl+Shift+I
        (e.ctrlKey && e.keyCode == 85) || // Ctrl+U
        (e.ctrlKey && e.shiftKey && e.keyCode == 67)) { // Ctrl+Shift+C
      e.preventDefault();
      return false;
    }
  }, false);
  
  // Disable right-click
  document.addEventListener('contextmenu', e => e.preventDefault());
  
  // Clear console methods
  const noop = () => {};
  const methods = ['log', 'debug', 'info', 'warn', 'error', 'clear'];
  methods.forEach((m) => {
    try {
      console[m] = noop;
    } catch (e) {}
  });
  
  // Anti-debug: debugger statement detection
  (function worker() {
    function check() {
      if (window.console && (console.log || console.firebug)) {
        window.location.reload();
      }
    }
    let t = setInterval(check, 1000);
    window.onfocus = check;
    return t;
  })();
  
  // Block paste events globally
  document.addEventListener('paste', function(e) {
    e.preventDefault();
    e.stopPropagation();
    return false;
  });
  
  // Override history to prevent back navigation abuse
  history.pushState = noop;
  
})();

