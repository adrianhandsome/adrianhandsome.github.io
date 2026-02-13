document.getElementById("registerForm").addEventListener("submit", function(e){

    e.preventDefault();

    let password = document.getElementById("password");
    let confirmPassword = document.getElementById("confirmPassword");
    let errorText = document.getElementById("passwordError");

    password.classList.remove("error-border");
    confirmPassword.classList.remove("error-border");
    errorText.innerText = "";

    if(password.value !== confirmPassword.value){

        password.classList.add("error-border");
        confirmPassword.classList.add("error-border");
        errorText.innerText = "Passwords do not match.";

        return;
    }

    alert("Registration Successful!");
    this.reset();

});