function validateForm() {
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    let usernameError = document.getElementById("usernameError");
    let passwordError = document.getElementById("passwordError");
    let message = document.getElementById("message");

    usernameError.textContent = "";
    passwordError.textContent = "";
    message.textContent = "";

    let isValid = true;

    
    if (username === "" && password === "") {
        message.style.color = "red";
        message.textContent = "Please fill out all required fields.";
        isValid = false;
    } else {

        
        if (username === "") {
            usernameError.textContent = "Please enter your username";
            isValid = false;
        }

        
        if (password === "") {
            passwordError.textContent = "Please enter your password";
            isValid = false;
        } 
        
        else if (password.length < 6) {
            passwordError.textContent = "Password must be at least 6 characters";
            isValid = false;
        }
    }


    if (isValid) {
        message.style.color = "green";
        message.textContent = "Login successful!";
    }

    return false;
}