function ValidateEmail(inputText){

    var mailformat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var email = inputText.value;

    if(email.match(mailformat)){
        alert("Email accepted..");
    }
    else{
        alert("You have entered an invalid email address!!");
        document.form1.text1.focus();
    }

}