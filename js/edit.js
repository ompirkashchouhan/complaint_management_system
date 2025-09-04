var updateBtn = document.getElementById("updateBtn");
var userName = document.getElementById("userName");
var userEmail = document.getElementById("userEmail");
var userId = document.getElementById("userId");
var userLocation = document.getElementById("userLocation");
var errorMsg = document.getElementById("errorMsg");
var userGender = document.getElementById("userGender");
var userCaste = document.getElementById("userCaste");

var profileImg = document.getElementById("profileImage");
var profileName = document.getElementById("profileName");
var profileEmail = document.getElementById("profileEmail");

const onBodyLoaded = () => {

  firebase.auth().onAuthStateChanged((user) => {
    if (user) {
      profileEmail.innerHTML = `${user.displayName}`;
      userName.value = user.displayName;
      userEmail.value = user.email;
      userId.value = user.uid;
      profileImg.setAttribute('src',`${user.photoURL}`)
    } else {
    }
  });
};



updateBtn.addEventListener("click", function () {
  if (userName.value === "") {
    errorMsg.innerHTML = "please enter username required !";
} else if (userLocation.value === "") {
    errorMsg.innerHTML = "please enter location required !";
  } else if (userGender.value === "Select Gender") {
    errorMsg.innerHTML = "please enter gender required !";
  } else if (userCaste.value === "") {
      errorMsg.innerHTML = "please enter caste required !";
    } else {
        
        firebase.auth().onAuthStateChanged((user) => {
            if (user) {
                
                const db = firebase.firestore();
                db.collection("users").get().then((querySnapshot) => {
                    querySnapshot.forEach((doc) => {
                        if(user.email === doc.data().email){
                    db.collection("users").doc(doc.id).set(                        
                        {
                          fullname: userName.value,
                          email: userEmail.value,
                          userId: userId.value,
                          locationName: userLocation.value,
                          gender: userGender.value,
                          caste: userCaste.value,                   
                        },
                        { merge: true }
                      )
                      .then(() => {
                        console.log(userName.value,userEmail.value,userId.value,userLocation.value,userGender.value,userCaste.value);
                        console.log("Document successfully written!");
                      })
                }
            });
        });
      }
    });
    
    console.log(userLocation.value);
    errorMsg.innerHTML = "profile updated .";
    errorMsg.style.color = "green";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 1500);

    // userLocation.value = "";
    // userGender.value = "";
    // userGender.value = "";
    // userCaste.value = "";
    // location.assign("./profile.html");
  }
});

const goBackBtn = document.getElementById("goBackBtn")
goBackBtn.addEventListener('click',function(){
  location.assign("./profile.html")
})
