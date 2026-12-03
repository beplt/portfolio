// Header sign-in dropdown: open it again (with the "wrong password" message) after a failed try,
// and put the cursor in the password box whenever it opens.
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.getElementById('signinToggle');
  if (!toggle || !window.bootstrap) return;

  toggle.addEventListener('shown.bs.dropdown', function () {
    var box = document.getElementById('navPassword');
    if (box) box.focus();
  });

  if (toggle.dataset.signinOpen === 'true') {
    window.bootstrap.Dropdown.getOrCreateInstance(toggle).show();
  }
});
