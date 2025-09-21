/*const scriptURL = 'https://script.google.com/macros/s/AKfycbwp_9wXjmE0c4Ovb_lnio3EdEVrhayuOaPuz3Qw3sZtjBpwmnuwqAr_IZrXjl60E3Y3Ig/exec';
  const form = document.getElementById('contact-form');

  form.addEventListener('submit', e => {
    e.preventDefault();
    fetch(scriptURL, {
      method: 'POST',
      body: new FormData(form)
    })
    .then(response => alert("Message sent successfully!"))
    .catch(error => alert("Error occurred!"));
  });
  */


  const scriptURL = 'https://script.google.com/macros/s/AKfycbwZv0IWQiqds6-7lyBOWlIgfwTlVkgfDTNhw4OY7afYvRK81m4-UPXI-hIL2p5dM4NGyA/exec'; // URL
const form = document.getElementById("form");

form.addEventListener("submit", e => {
  e.preventDefault();

  const data = new FormData();
  data.append("name", document.getElementById("name").value.trim());
  data.append("email", document.getElementById("email").value.trim());
  data.append("phone", document.getElementById("phone").value.trim());
  data.append("message", document.getElementById("message").value.trim());

  fetch(scriptURL, { method: "POST", body: data })
    .then(response => {
      alert("✅ Message sent successfully!");
      form.reset();
    })
    .catch(error => {
      console.error("❌ Error!", error.message);
      alert("Error sending message. Please try again.");
    });
});



  