function phoneNumberCheck(numText){
    var num = numText.value;
    var phone = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;

    if(num.match(phone)){
        alert("Phone number is accepted....");
    }
    else{
        alert("Phone number entered is invalid ");
    }


}