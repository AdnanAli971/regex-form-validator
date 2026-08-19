let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("form");

form.addEventListener("submit",function(dets){
    dets.preventDefault()
    document.querySelector("#email-message").textContent = "";
    document.querySelector("#password-message").textContent = "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    let emailans = emailRegex.test(email.value);
    let passwordans = passwordRegex.test(password.value);
    let isValid = true
    if(!emailans){
        document.querySelector("#email-message").textContent = "Email is incorrect";
        isValid = false
    }
    if(!passwordans){
        document.querySelector("#password-message").textContent = "Password is incorrect";
        isValid = false
    }
    if(isValid){
        alert("Succesfully Sign Up")
        email.value = ""
        password.value = ""
    }
    

})
