var body = document.getElementsByTagName("body")[0];
var profileImg = document.getElementById("profileImg");
var profileImgInner = document.getElementById("profileImgInner")
var logOutLink = document.getElementById("logOutLink");

// // Log Out Current User
logOutLink.addEventListener("click", function () {
  firebase.auth().signOut()
    .then((res) => {
      setTimeout(() => {
        location.assign("../index.html");
      }, 2500);
    })
    .catch((error) => {
      console.log(error)
    });
});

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

if(!navigator.onLine){
  body.innerHTML = `<center><h5 style="margin-top:200px;">No Internet Connection !</h5></center>`
}

const bodyLoaded = () => {
  try {
   showLoader()
   firebase.auth().onAuthStateChanged((user) => {
      if (user) {
        profileImg.setAttribute("src",`${user.photoURL}`)
        profileImgInner.setAttribute("src",`${user.photoURL}`)
  
        const db = firebase.firestore();
  
        // Show Complaints From Firebase
        db.collection("Complaints").orderBy("complaintDate").get()
          .then((querySnapshot) => {
            querySnapshot.forEach((doc) => {
              
              var dataFromFirebase = doc.data();
              
              var container = document.createElement("div");
              container.setAttribute("class","container mainAddComplaint myContainer");
              container.setAttribute("id", `${doc.id}`);
  
              var row = document.createElement("div");
              row.setAttribute("class", "row rowsMain");
  
              var row1 = document.createElement("div");
              row1.setAttribute("class","col col-xl-2 col-lg-2 col-md-1 col-sm-12 col-xs-12"
              );
  
              var row2 = document.createElement("div");
              row2.setAttribute("class","col col-xl-8 col-lg-8 col-md-10 col-sm-12 col-xs-12"
              );
  
              var complaintDetailsDiv = document.createElement("div");
              complaintDetailsDiv.setAttribute("class", "complaintDetails");
              complaintDetailsDiv.setAttribute("id", "complaintDetails");
  
              var imageSecDiv = document.createElement("div");
              imageSecDiv.setAttribute("class", "imageSec");
  
              var urlImage = document.createElement("img");
              urlImage.setAttribute("src", `${dataFromFirebase.complaintUrl}`);
              urlImage.setAttribute("id", "complainurlImg");
              urlImage.setAttribute("alt", "Image");
  
              var titleBtnSection = document.createElement("div");
              titleBtnSection.setAttribute("class", "titleBtnSec");
  
              var deleteBtnSection = document.createElement("div");
              deleteBtnSection.setAttribute("class", "titleDeleteSec");
  
              var h5Title = document.createElement("h5");
              h5Title.setAttribute("id", "complainTitle");
              h5Title.innerHTML = `${dataFromFirebase.complaintTitle}`;
  
              var deleteIconImg = document.createElement("img");
              deleteIconImg.setAttribute("src","./../assets/images/delete-button.png");
              deleteIconImg.setAttribute("alt", "Delete-Icon-Img");
              deleteIconImg.addEventListener('click', () => {
              if (confirm('Are you sure you want to delete this Complaint?')) {
                  deleteFunc(doc.id);
                }
              });
              deleteIconImg.setAttribute("id", `deleteIcon`);
  
              var complanDesc = document.createElement("p");
              complanDesc.setAttribute("id", "complanDesc");
              complanDesc.innerHTML = `${dataFromFirebase.complaintDesc}`;
  
              var hr = document.createElement("hr");
  
              var editDateSec = document.createElement("div");
              editDateSec.setAttribute("class", "editDateSec");
  
              var editIconImg = document.createElement("img");
              editIconImg.setAttribute("src", "./../assets/images/edit.png");
              editIconImg.setAttribute("alt", "Edit-Icon-Img");
              editIconImg.setAttribute("id", "editIcon");
              editIconImg.addEventListener('click',()=>{
                if(confirm("Are you sure you want to edit this Complaint?")){
                  editFunc(doc.id)
                }
              })
  
              var complainOwner = document.createElement("span");
              complainOwner.setAttribute("id", "complainOwner");
              complainOwner.innerHTML = `${"@"+dataFromFirebase.postedOwner.toLowerCase()}`;
  
              var complainDate = document.createElement("span");
              complainDate.setAttribute("id", "complainDate");
              complainDate.innerHTML = `${dataFromFirebase.complaintDate}`;
  
              var row3 = document.createElement("div");
              row3.setAttribute("class","col col-xl-2 col-lg-2 col-md-1 col-sm-12 col-xs-12");
  
              // All Elements appendChild //
  
              row.appendChild(row3);
              row.appendChild(row2);
              row2.appendChild(complaintDetailsDiv);
              complaintDetailsDiv.appendChild(imageSecDiv);
              imageSecDiv.appendChild(urlImage);
              complaintDetailsDiv.appendChild(titleBtnSection);
              titleBtnSection.appendChild(deleteBtnSection);
              deleteBtnSection.appendChild(h5Title);
              deleteBtnSection.appendChild(deleteIconImg);
              titleBtnSection.appendChild(complanDesc);
              titleBtnSection.appendChild(hr);
              complaintDetailsDiv.appendChild(titleBtnSection);
              titleBtnSection.appendChild(editDateSec);
              editDateSec.appendChild(editIconImg);
              editDateSec.appendChild(complainOwner);
              editDateSec.appendChild(complainDate);
              row.appendChild(row1);
              container.appendChild(row);
              body.appendChild(container);
  
              if(user.displayName !== dataFromFirebase.postedOwner){
                  editIconImg.style.display = "none";
                  deleteIconImg.style.display = "none";
              }
            });
          })
        } else {
          alert("User not login please ! Logged In")
          location.assign("../index.html");
        }
        hideLoader()
    });
  } catch (error){
    console.log(error)
    hideLoader()
  }

};


function deleteFunc(complaintId) {
  const db = firebase.firestore();
  firebase.firestore().collection("Complaints").doc(complaintId).delete()
  .then(() => {
      location.assign("./home.html")
  })
  .catch((error) => {
      console.error("Error deleting complaint: ", error);
  });
}

function editFunc(complaintId){
  localStorage.setItem("ComplaintId",JSON.stringify(complaintId))
  location.assign("./complaints.html")  
}

// Add Post Section
var addBtn = document.getElementById("addBtn");
addBtn.addEventListener("click", function () {
  location.assign("./complaints.html");
  localStorage.setItem("ComplaintId",JSON.stringify("add"))
});