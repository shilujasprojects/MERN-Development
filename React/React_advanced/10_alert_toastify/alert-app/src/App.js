import logo from './logo.svg';
import './App.css';
import Swal from 'sweetalert2';

function App() {

  const handleAlertClick = () =>{
    Swal.fire('This is an alert dialog box');
  }

  const handleConfirmClick = () => {
    Swal.fire({
      title : 'Are you sure?',
      text : 'You won\'t be able to revert this !!',
      icon : 'warning',
      showCancelButton : true,
      confirmButtonText : 'Yes, delete it !!',
      cancelButtonText : 'No, Cancel it !!',
      reverseButtons : true
    }).then((result) => {
      if(result.isConfirmed){
        Swal.fire('Deleted!','Yoy file has been deleted.','success');
      }
      else if(result.dismiss===Swal.DismissReason.cancel){
        Swal.fire('Cancelled','Your file is safe :)','error');
      }
    });
  };

  const handlePromptClick =() =>{
    Swal.fire({
      title : 'Enter your name',
      input : 'text',
      inputLabel : 'Name',
      inputPlaceholder : 'Enter your name',
      showCancelButton : true,
      inputValidator : (value) => {
        if(!value){
          return 'You need to enter a name';
        }
      }
    }).then((result) => {
      if(result.isConfirmed){
        Swal.fire(`Hello ${result.value} !`);
      }
    });
  };


  const handleSuccessClick = () =>{
    Swal.fire('Success!','Your action has been completed','success');
  };

  const handleErrorClick = () =>{
    Swal.fire('Error!','Something went wrong','error');
  }

  const handleWarningClick = () =>{
    Swal.fire('Warning!','Please be Careful.','warning');
  }

  const handleInfoClick = () =>{
    Swal.fire('Info!','This is an informative message.','info');
  }

  const handleQuestionClick = () =>{
    Swal.fire({
      title : 'Are u sure?',
      text : 'Do you want to continue?',
      icon : 'question',
      showCancelButton : true,
      confirmButtonText : 'Yes',
      cancelButtonText : 'No'
    }).then((result)=>{
      if(result.isConfirmed){
        Swal.fire('Confirmed','You have clicked Yes','success');
      }
      else if(result.dismiss === Swal.DismissReason.cancel){
        Swal.fire('Cancelled!','You have clicked No','error')
      }
    });
  }
  return (
    <div className='m-4'>
      <h1>SweetAlert Example</h1> 
      <button onClick={handleAlertClick} className='btn btn-primary m-2'>Alert Dialog</button> <br/><br/>
      <button onClick={handleConfirmClick} className='btn btn-outline-info m-2'>Confirm Dialog</button> <br/><br/>
      <button onClick={handlePromptClick} className='btn btn-secondary m-2'>Prompt Dialog</button> <br/><br/>
      <button onClick={handleSuccessClick} className='btn btn-success m-2'>Success Dialog</button> <br/><br/>
      <button onClick={handleErrorClick} className='btn btn-danger m-2'>Error Dialog</button> <br/><br/>
      <button onClick={handleWarningClick} className='btn btn-warning m-2'>Warning Dialog</button> <br/><br/>
      <button onClick={handleInfoClick} className='btn btn-info m-2'>Info Dialog</button> <br/><br/>
      <button onClick={handleQuestionClick} className='btn btn-dark m-2'>Question Dialog</button> <br/><br/>
    </div>
  );
}

export default App;
