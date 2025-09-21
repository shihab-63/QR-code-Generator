const qrInput = document.getElementById("qrInput");
const qrButton = document.getElementById("qrButton");
const qrImage = document.getElementById("qrImage");

qrButton.addEventListener("click", () => {
  // Check Valid Input Value
  const inputValue = qrInput.value;
  if (inputValue === "") {
    return alert("Please Enter Name Or Link To Create QR Code");
  } else {
    qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inputValue}`;
  }
});
