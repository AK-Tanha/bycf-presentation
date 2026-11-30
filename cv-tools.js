(function () {
  'use strict';

  function findRoot() {
    return document.querySelector('.page') || document.querySelector('.content') || document.querySelector('main') || document.body;
  }

  function createToolbar(root) {
    var toolbar = document.createElement('div');
    toolbar.className = 'cv-tools';
    toolbar.setAttribute('data-html2canvas-ignore', 'true');

    var editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'cv-tools-edit';
    editBtn.textContent = 'Edit';
    editBtn.setAttribute('aria-pressed', 'false');
    editBtn.title = 'Make CV fields editable';

    var printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'cv-tools-print';
    printBtn.textContent = 'Print';
    printBtn.title = 'Print A4 CV';

    toolbar.appendChild(editBtn);
    toolbar.appendChild(printBtn);

    var hint = document.createElement('div');
    hint.className = 'cv-tools-hint';
    hint.textContent = 'Edit mode on. Click any text to change it. Refresh the page to restore the original CV.';

    document.body.appendChild(toolbar);
    document.body.appendChild(hint);

    var editing = false;

    editBtn.addEventListener('click', function () {
      editing = !editing;
      root.contentEditable = editing ? 'true' : 'false';
      editBtn.textContent = editing ? 'Done' : 'Edit';
      editBtn.setAttribute('aria-pressed', editing ? 'true' : 'false');
      document.body.classList.toggle('cv-editing', editing);
      hint.classList.toggle('is-visible', editing);
      if (editing) {
        var first = root.querySelector('h1, h2, p, li, td, th, span, div');
        if (first) {
          try { first.focus(); } catch (e) {}
        }
      } else {
        root.blur();
      }
    });

    // Prevent toolbar buttons from being edited when contenteditable is on root
    toolbar.contentEditable = 'false';
    hint.contentEditable = 'false';

    printBtn.addEventListener('click', function () {
      // Exit edit mode outline before printing
      var wasEditing = editing;
      if (wasEditing) {
        root.contentEditable = 'false';
      }
      window.print();
      if (wasEditing) {
        root.contentEditable = 'true';
      }
    });
  }

  function init() {
    var root = findRoot();
    if (!root) return;
    createToolbar(root);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
