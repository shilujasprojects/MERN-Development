function alphanumeric(inputText){
    var alphanum = inputText.value;
    var alphanumformat = /^[a-zA-Z0-9]+$/;

    if(alphanum.match(alphanumformat)){
        alert("Your registration number has accepted.... ");
        document.form1.text1.focus();
    }
    else{
        alert("Please input alphanumeric characters only?");
    }
}