let units = +prompt("Enter electricity units:");
let total = 0;

if (units <= 100) {
  total = units * 0.75;
} else {
  total = 100 * 0.75 + (units - 100) * 1.2;
}
document.writeln(" total price: " + total + "<br>");
let service = confirm("هل هتضيف مصاريف الخدمه ؟");
if (service == true) {
  let serviceprice = 5;
  document.writeln("service :  " + serviceprice + "<br>");
  total += 5;
  document.writeln("total price: " + total + "<br>");
}
let vat = (14 / 100) * total;
document.writeln("the vat 14% :" + vat + "<br>");
total += vat;
document.writeln("the total price after vat 14% :" + total);
