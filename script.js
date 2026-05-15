// // script.js

// let selectedRole = "";

// /* OPEN AUTH */

// function openAuth(role){

//     selectedRole = role;

//     document.getElementById("homePage")
//     .classList.remove("active-page");

//     document.getElementById("authPage")
//     .classList.add("active-page");

//     document.getElementById("roleHeading")
//     .innerText = role + " Portal";
// }

// /* LOGIN TAB */

// function showLogin(){

//     document.getElementById("loginForm")
//     .classList.remove("hide");

//     document.getElementById("signupForm")
//     .classList.add("hide");

//     document.getElementById("loginBtn")
//     .classList.add("active-toggle");

//     document.getElementById("signupBtn")
//     .classList.remove("active-toggle");
// }

// /* SIGNUP TAB */

// function showSignup(){

//     document.getElementById("signupForm")
//     .classList.remove("hide");

//     document.getElementById("loginForm")
//     .classList.add("hide");

//     document.getElementById("signupBtn")
//     .classList.add("active-toggle");

//     document.getElementById("loginBtn")
//     .classList.remove("active-toggle");
// }

// /* LOGIN */

// function loginUser(){

//     document.getElementById("authPage")
//     .classList.remove("active-page");

//     document.getElementById("dashboardPage")
//     .classList.add("active-page");

//     document.getElementById("dashboardHeading")
//     .innerText =
//     selectedRole.toUpperCase() + " DASHBOARD";

//     document.getElementById("sidebarTitle")
//     .innerText =
//     selectedRole.toUpperCase();

//     document.getElementById("welcomeText")
//     .innerText =
//     "Welcome " + selectedRole;
// }

// /* SIGNUP */

// function signupUser(){

//     alert("Account Created Successfully");

//     showLogin();
// }

// /* LOGOUT */

// function logoutUser(){

//     document.getElementById("dashboardPage")
//     .classList.remove("active-page");

//     document.getElementById("homePage")
//     .classList.add("active-page");
// }

// /* BACK */

// function goHome(){

//     document.getElementById("authPage")
//     .classList.remove("active-page");

//     document.getElementById("homePage")
//     .classList.add("active-page");
// }
// script.js

let selectedRole = "";

/* OPEN AUTH */

function openAuth(role){

    selectedRole = role;

    document.getElementById("homePage")
    .classList.remove("active-page");

    document.getElementById("authPage")
    .classList.add("active-page");

    document.getElementById("roleHeading")
    .innerText = role + " Portal";
}

/* LOGIN TAB */

function showLogin(){

    document.getElementById("loginForm")
    .classList.remove("hide");

    document.getElementById("signupForm")
    .classList.add("hide");

    document.getElementById("loginBtn")
    .classList.add("active-toggle");

    document.getElementById("signupBtn")
    .classList.remove("active-toggle");
}

/* SIGNUP TAB */

function showSignup(){

    document.getElementById("signupForm")
    .classList.remove("hide");

    document.getElementById("loginForm")
    .classList.add("hide");

    document.getElementById("signupBtn")
    .classList.add("active-toggle");

    document.getElementById("loginBtn")
    .classList.remove("active-toggle");
}

/* SIGNUP */

function signupUser(){

    const inputs =
    document.querySelectorAll("#signupForm input");

    const fullName = inputs[0].value;
    const email = inputs[1].value;
    const password = inputs[2].value;
    const confirmPassword = inputs[3].value;

    /* VALIDATION */

    if(
        fullName === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ){
        alert("Please Fill All Fields");
        return;
    }

    if(password !== confirmPassword){
        alert("Passwords Do Not Match");
        return;
    }

    /* SAVE USER */

    const user = {
        fullName: fullName,
        email: email,
        password: password,
        role: selectedRole
    };

    localStorage.setItem("portalUser",
    JSON.stringify(user));

    alert("Account Created Successfully");

    showLogin();
}

/* LOGIN */

function loginUser(){

    const email =
    document.querySelector(
    "#loginForm input[type='email']"
    ).value;

    const password =
    document.querySelector(
    "#loginForm input[type='password']"
    ).value;

    /* GET SAVED USER */

    const savedUser =
    JSON.parse(localStorage.getItem("portalUser"));

    /* CHECK USER */

    if(savedUser === null){
        alert("Please Sign Up First");
        return;
    }

    /* CHECK LOGIN DETAILS */

    if(
        email === savedUser.email &&
        password === savedUser.password
    ){

        selectedRole = savedUser.role;

        document.getElementById("authPage")
        .classList.remove("active-page");

        document.getElementById("dashboardPage")
        .classList.add("active-page");

        document.getElementById("dashboardHeading")
        .innerText =
        selectedRole.toUpperCase() + " DASHBOARD";

        document.getElementById("sidebarTitle")
        .innerText =
        selectedRole.toUpperCase();

        document.getElementById("welcomeText")
        .innerText =
        "Welcome " + savedUser.fullName;

    }else{

        alert("Invalid Email Or Password");
    }
}

/* LOGOUT */

function logoutUser(){

    document.getElementById("dashboardPage")
    .classList.remove("active-page");

    document.getElementById("homePage")
    .classList.add("active-page");
}

/* BACK */

function goHome(){

    document.getElementById("authPage")
    .classList.remove("active-page");

    document.getElementById("homePage")
    .classList.add("active-page");
}