const loginForm = document.querySelector('form');
const errorBox = document.createElement('div');

errorBox.style.color = "#e41e3f";
errorBox.style.backgroundColor = "#ffebe9";
errorBox.style.border = "1px solid rgba(228, 30, 63, 0.2)";
errorBox.style.padding = "12px";
errorBox.style.borderRadius = "8px";
errorBox.style.fontSize = "14px";
errorBox.style.marginBottom = "15px";
errorBox.style.display = "none";
loginForm.insertBefore(errorBox, loginForm.firstChild);

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const loginId = document.getElementById('login-id').value.trim();
    const loginPass = document.getElementById('login-password').value.trim();

    errorBox.style.display = "none";

    if (!loginId || !loginPass) {
        errorBox.innerText = "Please enter both fields.";
        errorBox.style.display = "block";
        return;
    }

    // Getting data stored during signup
    const storedUserData = localStorage.getItem('registeredFacebookUser');

    if (!storedUserData) {
        errorBox.innerText = "No account found. Please signup first.";
        errorBox.style.display = "block";
        return;
    }

    const userObj = JSON.parse(storedUserData);

    // Matching current input values with userObj values
    if (loginId === userObj.emailOrPhone && loginPass === userObj.password) {
        // Saving temporary session state
        localStorage.setItem('activeFacebookSession', JSON.stringify(userObj));
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    } else {
        errorBox.innerText = "Invalid credentials. Please try again.";
        errorBox.style.display = "block";
    }
});