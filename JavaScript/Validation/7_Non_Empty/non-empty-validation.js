function nonEmptyCheck(inputText){
    
    if(inputText.value == ""){
        alert("Please input a value???");
    }
    else{
        alert("Text is accepted..Proceed to next step");
        document.form1.text1.focus();
    }
}