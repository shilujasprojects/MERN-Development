function stringlength(inputText, minLength, maxLength)  // inputText, minLength, maxLength - used for receiving inputs
{
    var text = inputText.value;     // Here : text is a variable and receiving the value through parameter inputText
    var minLen = minLength;     // Here : variable used for condition checking that's why this used
    var maxLen = maxLength;

    if(text.length<minLen || text.length>maxLen){       // Here : checking condition minLen less than given text length and greater than given text length
        alert("Please input the user id between 6 to 8 characters");
    } 
    else{
        alert("Your userid accepted...");
    }

}