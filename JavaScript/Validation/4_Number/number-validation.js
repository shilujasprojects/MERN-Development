function allnumeric(inputText){
    var numbers = /^[0-9]+$/; 
    // Checking input field correct or not or numbers(0-9), /^ opening tag , [0-9] values between , +$/ closing tag

    var num = inputText.value;

    if(num.match(numbers)){
        alert("Your registration number has accepted.... ");
    }

    else{
        alert("Please input numeric characters only?");
    }
}