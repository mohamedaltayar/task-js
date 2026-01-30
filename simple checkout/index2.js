// simple checkout
let item_price = +prompt("enter the price ?");
let item_quantity = +prompt("enter the quantity ?");
let finalprice = item_price * item_quantity;
document.writeln("the final pirce :" + finalprice + "<br>");

if (finalprice >= 1000) {
  let shipping = 0;
  document.writeln("the shipping :" + shipping + "<br>");
  document.writeln(
    "the final price :" + finalprice + " Free shipping " + "<br>",
  );
} else {
  shipping = +60;
  document.writeln("the shipping :" + shipping + "<br>");
  finalprice += shipping;
  document.writeln("the final price :" + finalprice + "<br>");
}
let coupon = prompt("enter the coupon ?");
if (coupon == "pon10") {
  let discount10 = (10 / 100) * finalprice;
  document.writeln("the discount :" + discount10 + "<br>");
  finalprice -= discount10;
  document.writeln("the final price after discount :" + finalprice + "<br>");
} else {
  document.writeln(" not discount " + "<br>");
}
let vat = (14 / 100) * finalprice;
document.writeln("the vat 14% :" + vat + "<br>");
finalprice += vat;
document.writeln("the final price after vat 14% :" + finalprice);
