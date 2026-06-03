import React, { Component } from 'react';

class Render_List extends Component {

    constructor (props){
        super(props);
        this.state = {
            items : ["apple","orange","pineapple","grapes"],  //  array list

            // create array like object - dictionary
            users : [
                {name : "john", age : 29},
                {name : "sam", age : 24},
                {name : "peter", age : 23}
            ]
        };
    }

    
    render() {

        // let lis = this.state.items.map(function(itm,k){         //  here lis act as function - using map function 'items' array list can be listed 
                                                                        // itm - act as  a key to fetch the data from array list and k used for indexing the array list
        //     return <li>{itm}</li>           //  return or display the array list fetched  using map function
        // })
        
        return (
            <div className='mt-5 p-5'>
               <h3> List of Fruits :</h3>
                <ul>
                    {/* {lis}             calling the lis function */}


                    {/* OR directly put the printing code into it. without using variable like 'lis' */}

                    {/* {
                        this.state.items.map(function(itm,k){
                            return <li>{itm}</li>
                        })
                    } */}



                    {/* OR dirctly put the printing code using arrow function */}

                    {
                        this.state.items.map((itm,k)=>             
                            <li key={k}>{itm}</li>
                        )
                        
                    }
                     {/* set key=k for remove missing key warning - k is not neceessary to use, it can be ignored ; it is used for indexing purpose  */}
                    
                </ul>

                <table  className='m-5'>
                    <h3>Table with name and age</h3>
                    <tr>
                        <td>
                            Name
                        </td>
                        <td>
                            Age
                        </td>
                     </tr>

                        {
                            this.state.users.map((itm,k)=>{
                                return(
                                    <tr>
                                        <td>{itm.name}</td>
                                        <td>{itm.age}</td>
                                    </tr>
                                )
                            })
                        }
                   
                </table>
            </div>
        );
    }
}

export default Render_List;