// This website template was created by: Shishir Pokharel
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    if (!form.checkValidity()) {
      e.preventDefault();
      form.reportValidity();
    }
    // If valid, allow natural submit (go to thankyou.html)
  });
});
