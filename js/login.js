var loginUserEmail = document.getElementById("loginUserEmail");
var loginPassword = document.getElementById("loginPassword");

var emailFormat = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/; // Email Format Embed
var loginMessage = document.getElementById("errorMsg");

// Password Show || Hide
const toggleBtn = document.getElementById("showHideIcon");
toggleBtn.addEventListener("click", () => {
  const type = loginPassword.getAttribute("type");
  if (type === "password") {
    loginPassword.setAttribute("type", "text");
    loginPassword.setAttribute("type", "text");
    toggleBtn.src = "./assets/images/show.png";
  }
  if (type === "text") {
    loginPassword.setAttribute("type", "password");
    loginPassword.setAttribute("type", "password");
    toggleBtn.src = "./assets/images/hidden.png";
  }
});

// // If User Is Already Login Then Redirect Home
// const userAlreadyLogin=()=>{
//   firebase.auth().onAuthStateChanged((user) => {
//     if (user) {
//       location.assign("./pages/home.html")
//     }
//   });
// }

function login() {
  if (loginUserEmail.value === "") {
    loginMessage.innerHTML = "Please enter user email !";
    loginMessage.style.color = "red";
    setTimeout(() => {
      loginMessage.innerHTML = "";
    }, 4500);
  } else if (!emailFormat.test(loginUserEmail.value)) {
    errorMsg.style.display = "block";
    errorMsg.innerHTML = "Enter your correct email format !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 4500);
  } else if (loginPassword.value === "") {
    loginMessage.innerHTML = "Please enter user password !";
    loginMessage.style.color = "red";
    setTimeout(() => {
      loginMessage.innerHTML = "";
    }, 4500);
  } else if (loginPassword.value.length < 8) {
    loginMessage.innerHTML =
      "Please enter user password at least 8 characters !";
    loginMessage.style.color = "red";
    setTimeout(() => {
      loginMessage.innerHTML = "";
    }, 4500);
  } else {
    firebase
      .auth()
      .signInWithEmailAndPassword(loginUserEmail.value, loginPassword.value)
      .then((userCredential) => {
        var user = userCredential.user;
        loginMessage.innerHTML = "Log In Successfully .";
        loginMessage.style.color = "green";
        loginUserEmail.value = "";
        loginPassword.value = "";
        setTimeout(() => {
          location.assign("./pages/home.html");
        }, 2500);
      })
      .catch((error) => {
        const user = firebase.auth().currentUser;
        var errorCode = error.code;
        var errorMessage = error.message;
        console.log(errorMessage);
        if (
          errorMessage ===
          "A network error (such as timeout, interrupted connection or unreachable host) has occurred."
        ) {
          loginMessage.innerHTML = "No internet connection !";
          loginMessage.style.color = "red";
          setTimeout(() => {
            loginMessage.innerHTML = "";
          }, 10000);
        }
      });
  }
}

const googleLoginBtn = document.getElementById("googleLoginBtn");

function googleLogin() {
  var provider = new firebase.auth.GoogleAuthProvider();
  firebase
    .auth()
    .signInWithPopup(provider)
    .then((result) => {
      /** @type {firebase.auth.OAuthCredential} */
      var credential = result.credential;
      var token = credential.accessToken;
      var user = result.user;

      console.log("USER => => =>", user);
      // Initialize Cloud Firestore and get a reference to the service
      const db = firebase.firestore();

      db.collection("usres")
        .doc(user.uid)
        .set({
          fullname: user.displayName,
          email: user.email,
          userId: user.uid,
        })
        .then(() => {
          console.log("Document successfully written!");
        })
        .catch((error) => {
          console.error("Error writing document: ", error);
        });

      setTimeout(() => {
        window.location.href = "./pages/home.html";
      }, 2000);
    })
    .catch((error) => {
      var errorCode = error.code;
      var errorMessage = error.message;
      console.log(errorMessage);
    });
}

googleLoginBtn.addEventListener("click", googleLogin);

const loginFacebook = document.getElementById("loginFacebook");
const loginWithFacebook = () => {
  try {
    const provider = new firebase.auth.FacebookAuthProvider();

    firebase
      .auth()
      .signInWithPopup(provider)
      .then((result) => {
        /** @type {firebase.auth.OAuthCredential} */
        var credential = result.credential;
        var user = result.user;
        var accessToken = credential.accessToken;
        location.assign("./pages/home.html");
        console.log("Result >", result);
      })
      .catch((error) => {
        var errorCode = error.code;
        var errorMessage = error.message;
        var email = error.email;
        var credential = error.credential;
        console.log("ERROR >", error);
      });
  } catch (error) {
    console.error("Error during Facebook login:", error.message);
  }
};
loginFacebook.addEventListener("click", loginWithFacebook);
