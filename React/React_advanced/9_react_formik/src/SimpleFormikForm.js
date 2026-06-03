import React from 'react';
import {Formik , Form , Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function SimpleFormikForm() {
    // Validation Schema

    const schema = Yup.object({
        username : Yup.string().required("Username is required"),
        email : Yup.string("Invalid Email").required("Email is required"),

    });



  return (
    <div style = {{ width : "300px" , margin : "20px auto" }}>
        <h2>Simple Formik Form</h2>

        <Formik
            initialValues = {{ username : "" , email : "" }}
            validationSchema = {schema}
            onSubmit = {(values) => {
                alert("Form Submitted \n "+ JSON.stringify(values,null,2));
            }}
        >
            <Form>
                <label className='mt-3'>User name </label>
                <Field  name ="username" className="form-control" />
                <ErrorMessage 
                    name ="username"
                    component = "div"
                    style = {{ color : "red" , marginBottom : "10px"}}
                />

                <label className='mt-3'>Email </label>
                <Field  name ="email" type="email" className="form-control" />
                <ErrorMessage 
                    name ="email"
                    component = "div"
                    style = {{ color : "red" , marginBottom : "10px"}}
                />

                <button type="submit" style = {{marginTop : "10px"}} className = "btn btn-primary">
                    Submit
                </button>
            </Form>

           
        </Formik>
      
    </div>
  )
}

export default SimpleFormikForm;
