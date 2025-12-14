// //1️⃣ تابع بدون ورودی و بدون خروجی
// //(No Parameter – No Return)
// // 1-فقط کاری انجام می‌دهد.
// function sayHello() {
//   console.log("سلام دنیا");
// }
// sayHello();
// //2️⃣ تابع با ورودی و بدون خروجی
// // (Parameter – No Return)
// // ورودی می‌گیرد ولی فقط اجرا می‌شود
// function greet(name) {
//   console.log("سلام " + name);
// }
// greet("علی");
// //3️⃣ تابع بدون ورودی و با خروجی
// // (No Parameter – Return)
// //  مقدار تولید می‌کند.
// function getYear() {
//   return 2025;
// }
// console.log(getYear());
// //4️⃣ تابع با ورودی و با خروجی ✅ (مهم‌ترین نوع)
// // (Parameter – Return)
// //  ورودی می‌گیرد و نتیجه برمی‌گرداند.
// function sum(a, b) {
//   return a + b;
// }
// console.log(sum(5, 7));

// add();
// function add( ){
//     let a=12;
//     let b=20;
//     let c=a+b;
//    console.log(c);
// }

//  function myfunction(){
//    let y=23;
//    let x=2;
//    let h=y*x;
//    window.alert('this is forntend class' +" "+ h);
//  };
//  myfunction();
function add(a, b) {
  return a + b;
}
// console.log(add(100, 10));
// console.log(add(100, 1000));
// console.log(add(15, 10));
// function getYear() {
//   return 2025;
// }
// console.log(getYear());
// function changetext() {
//   document.getElementById('text').innerText='really great';
// }
// function changecolor(){
//   document.getElementById('box').style.background=" rgba(55, 32, 2, 1) ";
// }
// function Changebackground(){
//  document.getElementById('test').style.background=' rgba(48, 30, 5, 1)';

// }

// function checkAge(age){
//   if(age>=18){
//     console.log('بزرگ سال');
//   }
//   else{
//     console.log('نابالغ هستی');
//   }
// }
checkAge(12);
const student={
  lastName:'Alizada',
  phone:8765432,
  sayhHello:function(){
    console.log('سلام  '+ this.lastName +" "+ this.phone);
  }
};
student.sayhHello();

