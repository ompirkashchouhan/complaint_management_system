// var localStorageUsers = JSON.parse(localStorage.getItem("Users : ")) || []

var userName = document.getElementById("userName");
var userEmail = document.getElementById("userEmail");
var userPassword = document.getElementById("userPassword");
var userConfirmPassword = document.getElementById("userConfirmPassword");

var emailFormat = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/; // Email Format Embed

// Error Message
var errorMsg = document.getElementById("errorMsg");
// Sign Up Button
var signUpBtn = document.getElementsByClassName("signUpBtn")[0];

// Password Show || Hide
const toggleBtn = document.getElementById("showHideIcon");
toggleBtn.addEventListener("click", () => {
  const type = userPassword.getAttribute("type");
  if (type === "password") {
    userPassword.setAttribute("type", "text");
    userConfirmPassword.setAttribute("type", "text");
    toggleBtn.src = "../assets/images/show.png";
    toggleBtnSecond.src = "../assets/images/show.png";
  }
  if (type === "text") {
    userPassword.setAttribute("type", "password");
    userConfirmPassword.setAttribute("type", "password");
    toggleBtn.src = "../assets/images/hidden.png";
    toggleBtnSecond.src = "../assets/images/hidden.png";
  }
});
const toggleBtnSecond = document.getElementById("showHideIcon2");
toggleBtnSecond.addEventListener("click", () => {
  const type = userConfirmPassword.getAttribute("type");
  if (type === "password") {
    userConfirmPassword.setAttribute("type", "text");
    userPassword.setAttribute("type", "text");
    toggleBtnSecond.src = "../assets/images/show.png";
    toggleBtn.src = "../assets/images/show.png";
  }
  if (type === "text") {
    userConfirmPassword.setAttribute("type", "password");
    userPassword.setAttribute("type", "password");
    toggleBtnSecond.src = "../assets/images/hidden.png";
    toggleBtn.src = "../assets/images/hidden.png";
  }
});

signUpBtn.addEventListener("click", async function () {
  // Validation
  if (userName.value === "") {
    errorMsg.style.display = "block";
    errorMsg.innerHTML = "Enter your name !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 10000);
  } else if (userEmail.value === "") {
    errorMsg.style.display = "block";
    errorMsg.innerHTML = "Enter your email !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 10000);
  } else if (!emailFormat.test(userEmail.value)) {
    errorMsg.style.display = "block";
    errorMsg.innerHTML = "Enter your correct email format !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 10000);
  } else if (userPassword.value === "") {
    errorMsg.style.display = "block";
    errorMsg.innerHTML = "Enter your password !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 10000);
  } else if (userPassword.value.length < 8) {
    errorMsg.style.display = "block";
    errorMsg.innerHTML = "Enter your password at-least 8 characters !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 10000);
  } else if (userConfirmPassword.value === "") {
    errorMsg.style.display = "block";
    errorMsg.innerHTML = "Enter your confirm password !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 10000);
  } else if (userConfirmPassword.value !== userPassword.value) {
    errorMsg.style.display = "block";
    errorMsg.innerHTML = "Password does not macthed !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 10000);
  } else {
    firebase
      .auth()
      .createUserWithEmailAndPassword(
        userEmail.value,
        userConfirmPassword.value
      )
      .then((userCredential) => {
        var user = userCredential.user;
        user.updateProfile({
          displayName: userName.value,
          photoURL: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO2lZfoLh6Riuxdej2hx1Rhwz9HaYbze1OQiHDl_RvrLGZBih-PTkwkcyVQ2jIfMo146Q&usqp=CAU"
        })
        // Initialize Cloud Firestore and get a reference to the service
        const db = firebase.firestore();

        db.collection("users").add({
            fullname: userName.value,
            email: userEmail.value,
            password: userConfirmPassword.value,
            userId: user.uid
          })
          .then((docRef) => {
            console.log("Document written with ID: ", docRef.id);
          })
          .catch((error) => {
            console.error("Error adding document: ", error);
          });

        errorMsg.style.display = "block";
        errorMsg.innerHTML = "Registered Successfully!";
        errorMsg.style.color = "green";
        userName.value = "";
        userEmail.value = "";
        userPassword.value = "";
        userConfirmPassword.value = "";
        setTimeout(() => {
          location.assign("../index.html");
        }, 2000);
      })
      .catch((error) => {
        var errorCode = error.code;
        var errorMessage = error.message;
        errorMsg.style.display = "block";
        errorMsg.style.lineHeight = "0.9";
        errorMsg.style.color = "red"
        errorMsg.innerHTML = errorMessage;
        setTimeout(() => {
          errorMsg.innerHTML = "";
        }, 5000);
        console.log("< = < error > = >", errorMessage);
      });
  }
});