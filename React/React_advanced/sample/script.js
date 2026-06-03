

// function add (){
//   var n =5;
// var s=0;
//   var i =0;
//   while (i<n){
//     sum= sum+i;
//     i++;
//   }  
//   document.write(n);
//   console.log(n);       
// }

// add();

// var n= 5;

// function add(){
//   let sum =0;
//  for (let i=0; i<n;i++){
//   sum = sum +i;
//  }
//  console.log('sum of digits :',sum);
// }

// add();

function outer(){
  let n =10;
  return function add(){
    let sum = 0;
    for (let i=0; i<n;i++){
      sum = sum +i;
    }
    console.log('Sum of digits : ',sum)
  }
}

const count = outer();
count();
