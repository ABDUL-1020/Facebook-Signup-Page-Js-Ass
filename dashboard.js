document.addEventListener("DOMContentLoaded", function() {
    const sessionData = localStorage.getItem('activeFacebookSession');

    // Security Gate: Redirect to login if user is not authenticated
    if (!sessionData) {
        window.location.href = "login.html";
        return;
    }

    const userObj = JSON.parse(sessionData);

    // Injecting user data dynamically into your extracted layout elements
    const navbarUsername = document.querySelector('.navbar-username');
    const composerButton = document.querySelector('.composer-input');
    const avatarLabels = document.querySelectorAll('.avatar--c5');

    // Displaying dynamic names from userObj
    if (navbarUsername) navbarUsername.innerText = `${userObj.firstName} ${userObj.lastName}`;
    if (composerButton) composerButton.innerText = `What's on your mind, ${userObj.firstName}?`;

    // Updating avatar initials based on the user's name initials
    const initials = (userObj.firstName[0] + userObj.lastName[0]).toUpperCase();
    avatarLabels.forEach(avatar => {
        avatar.innerText = initials;
    });

    // Creating a proper Logout action button inside the UI sidebar
    const leftSidebar = document.querySelector('.shortcut-list');
    if (leftSidebar) {
        const logoutLi = document.createElement('li');
        logoutLi.innerHTML = `<a href="#" id="logoutAction" style="color: #e41e3f; font-weight: bold;">Log Out Account</a>`;
        leftSidebar.appendChild(logoutLi);

        document.getElementById('logoutAction').addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('activeFacebookSession'); // Destroys session state
            alert("Logged out successfully!");
            window.location.href = "login.html";
        });
    }
});