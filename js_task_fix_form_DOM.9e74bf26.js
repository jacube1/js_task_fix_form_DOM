"use strict";var inputs=document.querySelectorAll("form input");inputs.forEach(function(e){var t=document.createElement("label");t.className="field-label",t.htmlFor=e.id;var r=e.name.replace(/([A-Z])/g," $1").replace(/^./,function(e){return e.toUpperCase()}).trim();t.textContent=r,e.placeholder=r,e.parentNode.insertBefore(t,e)});
//# sourceMappingURL=js_task_fix_form_DOM.9e74bf26.js.map
