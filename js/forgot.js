const userEmail = document.getElementById("loginUserEmail");
var emailFormat = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/; // Email Format Embed
var errorMsg = document.getElementById("errorMsg");

const forgotPass = () => {
  if (userEmail.value === "") {
    errorMsg.innerHTML = "Please enter user email !";
    errorMsg.style.color = "red";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 2500);
  } else if (!emailFormat.test(userEmail.value)) {
    errorMsg.style.display = "block";
    errorMsg.innerHTML = "Enter your correct email format !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 2500);
  } else {
    firebase.auth().sendPasswordResetEmail(userEmail.value)
      .then(() => {
        // Password reset email sent!
        console.log("Password reset email sent!")
        userEmail.value = "";
        userEmail.focus();
      })
      .catch((error) => {
        var errorCode = error.code;
        var errorMessage = error.message;
      });
  }
};
