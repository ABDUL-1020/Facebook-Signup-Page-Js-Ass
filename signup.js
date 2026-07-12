// Selecting DOM elements from the extracted signup template
const signupForm = document.querySelector('form');
const errorBox = document.createElement('div');

// Styling errorBox to match Facebook's red alert scheme
errorBox.style.color = "#e41e3f";
errorBox.style.backgroundColor = "#ffebe9";
errorBox.style.border = "1px solid rgba(228, 30, 63, 0.2)";
errorBox.style.padding = "12px";
errorBox.style.borderRadius = "8px";
errorBox.style.fontSize = "14px";
errorBox.style.marginBottom = "15px";
errorBox.style.display = "none";

// Inserting errorBox right above the input fields inside the form
signupForm.insertBefore(errorBox, signupForm.firstChild);

// 1. submitHandler function jo submit form kery
function submitHandler(event) {
    // Preventing standard browser reload behavior
    event.preventDefault();

    // Fetching current dynamic field values using DOM
    const firstName = document.getElementById('first-name').value.trim();
    const surname = document.getElementById('surname').value.trim();
    const contact = document.getElementById('contact').value.trim();
    const password = document.getElementById('new-password').value.trim();
    const dobDay = document.getElementById('dob-day').value;
    const dobMonth = document.getElementById('dob-month').value;
    const dobYear = document.getElementById('dob-year').value;
    const genderElement = document.querySelector('input[name="gender"]:checked');

    // Resetting previous errors
    errorBox.style.display = "none";
    errorBox.innerText = "";

    // Condition 1: khalii form submit na ho... (Checking mandatory fields)
    if (!firstName || !surname || !contact || !password || !dobDay || !dobMonth || !dobYear || !genderElement) {
        errorBox.innerText = "Error: All fields are required. Form cannot be empty.";
        errorBox.style.display = "block";
        return; // Stops function execution
    }

    // Condition 2: password ki length 8 sai kam na ho.
    if (password.length < 8) {
        errorBox.innerText = "Error: Password must be at least 8 characters long.";
        errorBox.style.display = "block";
        return; // Stops function execution
    }

    // Condition 3: user ka tamaam data userObj mai rakhden...
    const userObj = {
        firstName: firstName,
        lastName: surname,
        emailOrPhone: contact,
        password: password,
        dateOfBirth: `${dobDay}-${dobMonth}-${dobYear}`,
        gender: genderElement.value
    };

    // Storing data into localStorage for cross-page login flow
    localStorage.setItem('registeredFacebookUser', JSON.stringify(userObj));

    // Form submit ke baad user ko alert ya console mai message show kerden
    console.log("User Data Saved inside userObj:", userObj);
    alert("User signup successfully!");

    // Redirecting user to login page after successful setup
    window.location.href = "login.html";
}

// Attaching handler to form submission event
signupForm.addEventListener('submit', submitHandler);