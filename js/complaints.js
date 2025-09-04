const body = document.getElementsByTagName("body")[0]
var complaintTitle = document.getElementById("complaintTitle");
var complaintDesc = document.getElementById("complaintDesc");
var currentDate = document.getElementById("currentDate");
var complaintUrl = document.getElementById("complaintUrl");
let getComplaintId = JSON.parse(localStorage.getItem("ComplaintId"));
const progressBar = document.getElementById("progressBar")

// Error Message
var errorMsg = document.getElementById("errorMsg");
// Save Button
var saveBtn = document.getElementById("saveBtn");


// Show loader
function showLoader() {
  document.getElementById('loader').style.display = 'block';
  document.getElementById('content').classList.add('hidden');
}

// Hide loader
function hideLoader() {
  document.getElementById('loader').style.display = 'none';
  document.getElementById('content').classList.remove('hidden');
}

const expBtn = document.getElementById("expBtn")

if(!navigator.onLine){
  body.innerHTML = `<center><h5 style="margin-top:200px;">No Internet Connection !</h5></center>`
}


complaintUrl.addEventListener('change',(inp)=>{

  let imgComplaint = inp.target.files[0]
    // Create the file metadata
  var metadata = {
    contentType: 'image/jpeg'
  };
  var storageRef = firebase.storage().ref();
  // Upload file and metadata to the object 'images/mountains.jpg'
  var uploadTask = storageRef.child('images/' + imgComplaint.name).put(imgComplaint, metadata);
  uploadTask.on(firebase.storage.TaskEvent.STATE_CHANGED, // or 'state_changed'
    (snapshot) => {
      saveBtn.style.display="none"
      expBtn.style.display="block"
      showLoader()
      // Get task progress, including the number of bytes uploaded and the total number of bytes to be uploaded
      var progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
      console.log('Upload is ' + progress + '% done');
      progressBar.style.display="block"
      progressBar.value = progress
      if (progress == 100) {
        setTimeout(() => {
          hideLoader()
          saveBtn.style.display="block"
          expBtn.style.display="none"
        }, 2300);
      }
      console.log(snapshot.totalBytes , "Helll")
      switch (snapshot.state) {
        case firebase.storage.TaskState.PAUSED: // or 'paused'
          console.log('Upload is paused');
          hideLoader()
          break;
        case firebase.storage.TaskState.RUNNING: // or 'running'
          console.log('Upload is running');
          break;
      }
    }, 
    (error) => {
      hideLoader()
      // A full list of error codes is available at
      // https://firebase.google.com/docs/storage/web/handle-errors
      switch (error.code) {
        case 'storage/unauthorized':
          // User doesn't have permission to access the object
          break;
        case 'storage/canceled':
          // User canceled the upload
          break;
  
        // ...
  
        case 'storage/unknown':
          // Unknown error occurred, inspect error.serverResponse
          break;
      }
    }, 
    () => {
      // Upload completed successfully, now we can get the download URL
        uploadTask.snapshot.ref.getDownloadURL().then((downloadURL) => {
        console.log('File available at', downloadURL);
        progressBar.style.display="none"

        const db = firebase.firestore();
        db.collection("ImageUrl").doc("URL").set({
          URL:downloadURL
        })
        .then(() => {
          console.log("URL successfully written!");
        })
        .catch((error) => {
          console.error("Error writing document: ", error);
        });

      });
    }
  );
  })


const renderData = async () => {

  showLoader()
  try {
    await firebase.auth().onAuthStateChanged((user) => {
      if (user) {
  
        const db = firebase.firestore();
        var docRef = db.collection("Complaints").doc(getComplaintId);
  
        docRef.get().then((doc) => {
            if (doc.exists) {
              complaintTitle.value = doc.data().complaintTitle;
              complaintDesc.value = doc.data().complaintDesc;
              // complaintUrl.value = doc.data().complaintUrl;
              currentDate.value = doc.data().complaintDate;
            } else {
              console.log("No such document!");
            }
          })
          .catch((error) => {
            console.log("Error getting document:", error);
          });
          hideLoader()
      } else {
        alert("User not login please ! Logged In")
        location.assign("../index.html")
      }
    });
  } catch (error) {
    hideLoader()
    console.log(error)
  }
};

saveBtn.addEventListener("click", function () {
  if (complaintTitle.value === "") {
    errorMsg.innerHTML = "Enter complaint title !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 4500);
  } else if (complaintDesc.value === "") {
    errorMsg.innerHTML = "Enter complaint description !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 4500);
  } else if (currentDate.value === "") {
    errorMsg.innerHTML = "Select date required !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 4500);
  } else if (complaintUrl.value === "" && complaintUrl.value.length === 0) {
    errorMsg.innerHTML = "Choose your photo !";
    setTimeout(() => {
      errorMsg.innerHTML = "";
    }, 4500);
  } else {

      if (getComplaintId === "add") {
        saveBtn.style.display="none"
        expBtn.style.display="block"

        showLoader()
        try {
          firebase.auth().onAuthStateChanged((user) => {
            if (user) {
              const db = firebase.firestore();
              var uid = user.uid;
    
              var docRef = db.collection("ImageUrl").doc("URL");
              docRef.get().then((doc) => {
                  if (doc.exists) {
                    db.collection("Complaints")
                    .add({
                      complaintTitle: complaintTitle.value,
                      complaintDesc: complaintDesc.value,
                      complaintDate: currentDate.value,
                      complaintUrl: doc.data().URL,
                      postedOwner: user.displayName,
                    })
                    .then((docRef) => {
                      // console.log("Added Complaint Successfully !", docRef.id);
                      window.location.href="./home.html"
                    })
                    .catch((error) => {
                      console.error("Error adding complaint : >", error);
                    });
                  } else {
                      console.log("No such document!");
                      hideLoader()
                  }
              }).catch((error) => {
                  console.log("Error getting document:", error);
                  hideLoader()
              });
            }
          });
        } catch (error) {
          console.log(error)
        }
  
        hideLoader()
      } else {

        showLoader()
        try {
          const db = firebase.firestore();
          db.collection("Complaints")
            .doc(getComplaintId)
            .set(
              {
                complaintTitle: complaintTitle.value,
                complaintDesc: complaintDesc.value,
                complaintDate: currentDate.value,
                complaintUrl: complaintUrl.value,
              },
              { merge: true }
            )
            .then(() => {
              console.log("Complaint Edited Successfully !");
              location.assign("./home.html");
            })
            .catch((error) => {
              hideLoader()
              console.error("Error writing document: ", error);
            });
            hideLoader()
          
        } catch (error) {
          console.log(error)
          hideLoader()
        }
        
      }
  }
});

// Go Back Function
var backBtn = document
  .getElementById("backBtn")
  .addEventListener("click", function () {
    location.assign("./home.html");
  });
