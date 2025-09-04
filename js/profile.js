let userName = document.getElementById("userName");
let userEmail = document.getElementById("userEmail");
let userPassword = document.getElementById("userPassword");
let userLocation = document.getElementById("userLocation");
let userCaste = document.getElementById("userCaste");
let userGender = document.getElementById("userGender");
let editProfileBtn = document.getElementById("editProfileBtn");
let goBackBtn = document.getElementById("goBackBtn");

let logOutLink = document.getElementById("logOut");

let profileImg = document.getElementById("profileImg");
let profileImgInner = document.getElementById("profileImgInner")

let profilePhoto = document.getElementById("profilePhoto")
let profileName = document.getElementById("profileName");

const onBodyLoaded = () => {
  firebase.auth().onAuthStateChanged((user) => {
    if (user) {
      console.log(user);
      profileImg.setAttribute('src',`${user.photoURL}`)
      profileImgInner.setAttribute('src',`${user.photoURL}`)
      profilePhoto.setAttribute('src',`${user.photoURL}`)
      profileName.innerHTML = user.displayName;
      userName.innerHTML = user.displayName;
      userEmail.innerHTML = user.email;

      

    } else {
    }
  });
};

goBackBtn.addEventListener("click", function () {
  location.assign("./home.html");
});
editProfileBtn.addEventListener("click", function () {
  location.assign("./edit.html");
});
logOutLink.addEventListener("click", function () {
  firebase.auth().signOut()
    .then(() => {
      location.assign("../index.html");
    })
    .catch((error) => {
      console.log("error", error);
    });
});
