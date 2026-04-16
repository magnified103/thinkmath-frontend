(function () {
  // Capture current onload handler installed by tikzjax.js
  var handler = window.onload;
  if (!window.tikzjax) {
    window.tikzjax = {};
  }
  // Provide a render API compatible with our components
  window.tikzjax.render = function () {
    if (typeof handler === 'function') {
      try { handler(); } catch (e) { /* noop */ }
    }
  };
})();
