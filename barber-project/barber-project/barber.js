
function bookNow() {
  let name =
document.getElementById("name").Value;
  let date =
document.getElementById("date").value;
  let message =
document.getElementById("message");
    
  if (name === "" || date === "") {
    message.innerText= "Please fill all fields!";
      return;
    }

    let phoneNumber = "2349112086167";

    message.innerText = "Hello, my name is " + name +
    "Iwant to book a haircut on " + date;

    let whatsappLimk = "https://wa.me/" + phoneNumber + "?text=" +
    encodeURIComponent(message);

      window.open(whatsappLimk, "_blank");

    message.innerText = "Booking confirmedfor " + name + "on " + date + " ✅";
}



function openLightbox(src) {

  document.getElementById("lightbox").styl
  e.display = "flex";

  document.getElementById("lightbox-img").src = src;
}

function closeLightbox() {

  document.getElementById("lightbox").styl
  e.display = "none";
}