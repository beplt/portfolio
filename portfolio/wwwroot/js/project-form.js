// Image links on the project form: one box per link, with a + button to add another.
// The boxes are joined into the hidden ImageUrls field (one link per line) when the form is sent,
// so the server still receives the same thing as before and checks it again with Regex.IsMatch.
document.addEventListener('DOMContentLoaded', function () {
  var form = document.querySelector('form[data-image-check]');
  if (!form) return;

  var box = form.querySelector('textarea[name="ImageUrls"]');
  var host = form.querySelector('#image-rows');
  var addButton = form.querySelector('#add-image');
  var message = form.querySelector('span[data-valmsg-for="ImageUrls"]');
  if (!box || !host || !addButton) return;   // no script support for the rows: the textarea stays usable

  var pattern = /^https?:\/\/\S+$/;
  box.classList.add('d-none');               // the rows replace the textarea

  // Small picture next to the box so you can see the link works.
  function showPreview(input, preview) {
    var value = input.value.trim();
    if (pattern.test(value)) {
      preview.src = value;
      preview.hidden = false;
    } else {
      preview.hidden = true;
    }
  }

  function addRow(value, focus) {
    var row = document.createElement('div');
    row.className = 'image-row';

    var preview = document.createElement('img');
    preview.className = 'image-row-preview';
    preview.alt = '';
    preview.hidden = true;
    preview.addEventListener('error', function () { preview.hidden = true; });

    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'form-control';
    input.placeholder = 'Paste an image link, such as https://…';
    input.setAttribute('aria-label', 'Image link');
    input.autocomplete = 'off';
    input.value = value || '';

    var remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'image-row-remove';
    remove.setAttribute('aria-label', 'Remove this link');
    remove.textContent = '×';

    input.addEventListener('input', function () {
      input.classList.remove('is-invalid');
      message.textContent = '';
    });
    input.addEventListener('change', function () { showPreview(input, preview); });

    // Enter adds the next box instead of sending the whole form.
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        addRow('', true);
      }
    });

    remove.addEventListener('click', function () {
      if (host.children.length > 1) {
        row.remove();
      } else {
        input.value = '';
        preview.hidden = true;
        input.focus();
      }
      message.textContent = '';
    });

    row.appendChild(preview);
    row.appendChild(input);
    row.appendChild(remove);
    host.appendChild(row);

    showPreview(input, preview);
    if (focus) input.focus();
  }

  // Start with the saved links (when editing, or when the server sent the form back), or one empty box.
  var saved = box.value.split('\n')
    .map(function (line) { return line.trim(); })
    .filter(function (line) { return line !== ''; });

  if (saved.length === 0) {
    addRow('', false);
  } else {
    saved.forEach(function (url) { addRow(url, false); });
  }

  addButton.addEventListener('click', function () { addRow('', true); });

  // Before sending: check every filled box, then pack them into the hidden field.
  form.addEventListener('submit', function (event) {
    var inputs = Array.prototype.slice.call(host.querySelectorAll('input'));
    var values = [];
    var error = '';

    inputs.forEach(function (input) {
      var value = input.value.trim();
      if (value === '') return;

      values.push(value);
      if (!pattern.test(value)) {
        input.classList.add('is-invalid');
        if (error === '') {
          error = 'Link ' + values.length + ' is not a valid image link. It must start with http:// or https://.';
          input.focus();
        }
      }
    });

    message.textContent = error;
    if (error !== '') {
      event.preventDefault();   // do not send the form
      return;
    }
    box.value = values.join('\n');
  });
});
