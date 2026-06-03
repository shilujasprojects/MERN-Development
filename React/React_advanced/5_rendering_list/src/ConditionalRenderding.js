import React from 'react'

function ConditionalRenderding() {

    let number = 2;

    // Using if statement

    const CheckNumber = () =>{
        if(number>0)
        {
            return <h1>{number} is a Positive Number.</h1>
        }
        else if(number<0){
            return <h1>{number} is a Negative Number.</h1>
        }
        else {
            return <h1>{number} is a Zero.</h1>
        }
    }


//  Login check 

  let isLoggedIn = true;  
  return (
    <div className='mt-5 p-5' >
        {/* Using if statemnet */}
        <CheckNumber />         {/* Calling the 'checkNumber' function component */}

        {/* Conditional Operator */}

        {number>0?<h1>Positive Number</h1>: number<0?<h1>Negative Number</h1>:<h1>Zero</h1>}

        {isLoggedIn?<h2>Welcome to website</h2>: <h2>Please login in</h2>}

        
      
    </div>
  )
}

export default ConditionalRenderding;
