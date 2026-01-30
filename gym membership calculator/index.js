// gym membership calculator

let monthly = 350;
let nummonths = +prompt("enter number of months");
let finalprice = monthly * nummonths;
document.writeln("the final price :" + finalprice + "<br>");
if (nummonths >= 6) {
  let discount6 = (10 / 100) * finalprice;
  document.writeln("the discount :" + discount6 + "<br>");
  finalprice -= discount6;
  document.writeln("the final price after discount :" + finalprice + "<br>");
} else if (nummonths >= 12) {
  let discount15 = (15 / 100) * finalprice;
  document.writeln("the discount :" + discount15 + "<br>");
  finalprice -= discount15;
  document.writeln("the final price after discount :" + finalprice + "<br>");
} else {
  document.writeln("error");
}
let personal_training = confirm("هل انت تحتاج مدرب شخصى ؟");
if (personal_training == true) {
  finalprice += 200;
  document.writeln("personal training :" + 200 + "<br>");
  document.writeln(
    "the final price after personal training :" + finalprice + "<br>",
  );
}
let vat = (14 / 100) * finalprice;
document.writeln("the vat 14% :" + vat + "<br>");
finalprice += vat;
document.writeln("the final price after vat 14% :" + finalprice);
