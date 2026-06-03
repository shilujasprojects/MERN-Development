import React from 'react'

const Sample = () => {
  return (
    <div>
      <h1>React Notes</h1>
      <ul>
        <li>
           <p>To run the react program that should be "App.js" which is a jsx file that is connected to the javascript file to run in the browser "index.js" . But actually brower doesn't allow javascript to run directly so through html file named "index.html" is used to run the the program using "id='route'" from js to html connection.</p>
           
        </li>
        <li>
          <p>React act as both library and framework of javascript.<br/><br/>library means : in-build functions can be used and <br/><br/> framework means : motifying the functions </p>
        </li>

        <li>
          <p>All variables,function used in the react program or project always call as "components"</p>
          <p>There are 2 type of components : </p>
          <ol>
            <li>
              <p>Class Component</p>
              <p>Initially introduced type of component and nowadays is not used due to increase of code lines and difficult logic  compared to functional component. </p>
              <p>Use shortcuts like : rcc , rce </p>
            </li>
            <li>
              <p>Functional Component</p>
              <p>Latest introduced type of component to reduce the number of code lines and easy logic</p>
              <p>Use shortcuts like : rfc , rfce , rafc, rafce </p>
            </li>
          </ol>
        </li>
      </ul>

      <h2>Class Component</h2>
      <ul>
        <li>
          <p>Class componnet always have a extended class named "component"</p>
        </li>
        <li>
          <p>The two primary data models used to manage how data flows and changes within an application : </p>
          <ol>
            <li>
              <p>State is used to store the temporary data value instead of variable; since there is no variable concept in React</p>
              <p>State is a built-in object used to hold data that might change over time, such as user input or API responses. </p>
              <ul type="circle">
                <li>
                  <p>Initialization: Initialized in the constructor or as a class field.</p>
                </li>
                <li>
                  <p>Modification: Must be updated using this.setState().</p>
                </li>
                <li>
                  <p>Re-rendering: When setState() is called, React automatically re-renders the component to reflect the change.</p>
                </li>
                <li>
                  <p>Immutability: You should not modify this.state directly, except in the constructor. </p>
                </li>
              </ul>
            </li>

            <li>
              <p>Props is used to get the data from parent class to child class</p>
            </li>

            
              <p>Props are used to pass data down the component tree (unidirectional data flow) and make components reusable. </p>
            
            <ul type="circle">
              <li>
                <p>Access: Accessed via "this.props"</p>
              </li>
              <li>
                <p>
                  Immutability: Props are read-only. A component must never modify its own props.
                </p>
              </li>
              <li>
                <p>
                  Passing Data: Passed as attributes in JSX, similar to HTML attributes.
                </p>
              </li>
              <li>
                <p>
                  Constructor Usage: If a constructor is used, props must be passed to "super(props)" to be accessible. 

                </p>
              </li>
            </ul>
          </ol>
          
          
        </li>

        <li>
          <p>preventDefault()  :  Already entered datas cleared akkathirikkan vendiii use cheyyunna in-built function </p>
          <p>for example : when 4 fieldsil 2 fields enter akkiyilla so validations error kannichu when submitting the form aa timil already entered akkiyaa datas avide thenne vennam without clearing them out</p>
          <p>Seen in form cases</p>
        </li>
       
      </ul>


       <h2>Function Component</h2>
       <ul>
        <li>React Hooks
          <ol>
            <li>useState : useState is a React Hook that lets you add a state variable to your component. <br /><br /> For Example : const [state, setState] = useState(initialState)<br /><br /></li>
            <li>useEffect</li>
            <li>useContext</li>
          </ol>
        </li><br/>

        <li>React Formik : Formik is a viable library. Formik in React helps achieve simpler state management, form submission, validation, and error message handling.
          
        </li>
       </ul>

    </div>
  )
}

export default Sample
