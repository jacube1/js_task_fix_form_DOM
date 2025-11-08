'use strict';
const inputs = document.querySelectorAll('form input');
inputs.forEach((input)=>{
    const label = document.createElement('label');
    label.className = 'field-label';
    label.htmlFor = input.id;
    const fieldName = input.name.replace(/([A-Z])/g, ' $1').replace(/^./, (str)=>str.toUpperCase()).trim();
    label.textContent = fieldName;
    input.placeholder = fieldName;
    input.parentNode.insertBefore(label, input);
});

//# sourceMappingURL=js_task_fix_form_DOM.f75de5e1.js.map
