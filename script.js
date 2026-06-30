document.getElementById("form").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let msg = document.getElementById("msg");

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === ""){
        msg.innerText = "Name is required";
        msg.style.color = "red";
        return;
    }

    if(!emailPattern.test(email)){
        msg.innerText = "Invalid email format";
        msg.style.color = "red";
        return;
    }

    if(password.length < 8){
        msg.innerText = "Password must be at least 8 characters";
        msg.style.color = "red";
        return;
    }

    msg.innerText = "Registration Successful!";
    msg.style.color = "green";
});

let formSection = document.querySelector(".section-box");

document.querySelectorAll(".color").forEach(btn => {
    btn.addEventListener("click", function(e){
        formSection.style.backgroundColor = e.target.dataset.color;
    });
});

const idCardInput = document.getElementById("id-card");
const previewImg = document.getElementById("preview");

idCardInput.addEventListener("change", function() {
    const file = this.files[0];

    if (file) {
        const reader = new FileReader();

        reader.addEventListener("load", function() {
            previewImg.setAttribute("src", this.result);
            previewImg.style.display = "block";
        });

        reader.readAsDataURL(file);
    } else {
        previewImg.setAttribute("src", "");
        previewImg.style.display = "none";
    }
});