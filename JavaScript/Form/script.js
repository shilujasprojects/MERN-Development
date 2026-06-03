function validateForm(){
    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const course = document.getElementById("course").value;
    const college = document.getElementById("college").value;
    const agree = document.getElementById("agree").checked;

    // Error value assign to variable

    const nameError = document.getElementById("name-error");
    const addressError = document.getElementById("address-error");
    const emailError = document.getElementById("email-error");
    const passwordError = document.getElementById("password-error");
    const courseError = document.getElementById("course-error");
    const collegeError = document.getElementById("college-error");
    const agreeError = document.getElementById("agree-error");

    // Initialize as empty data

    nameError.textContent = "";
    addressError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    courseError.textContent = "";
    collegeError.textContent = "";
    agreeError.textContent = "";

    let isValid = true;

    var mailformat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "" || /\d/.test(name)){         // === means check whether name is equal to "" and also check if it is a string
        nameError.textContent = "Please enter your name properly.";
        isValid = false;
    }

   if (address === ""){        
        addressError.textContent = "Please enter your address.";
        isValid = false;
    }

    if (email === ""|| !email.match(mailformat)){        
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    if (password === "" || password.length < 8){        
        passwordError.textContent = "Please enter a password with atleast 8 characters.";
        isValid = false;
    }

    if (course === ""){        
        courseError.textContent = "Please select your course.";
        isValid = false;
    }

     if (college === ""){        
        collegeError.textContent = "Please enter your college name.";
        isValid = false;
    }


    if (!agree){     
        agreeError.textContent = "Please agree to the above information.";
        isValid = false;
    }

    return isValid;

}