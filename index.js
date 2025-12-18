let totalPrice = 6500;
let accountBalance = 10000;
const isVip = false;

if (!isVip && accountBalance >= totalPrice * 0.9) {
   console.log("Скидка 10%");
   totalPrice *= 0.9
   console.log("Успешно! Покупка сделана ");
   accountBalance -= totalPrice
   console.log(accountBalance)
} else if (isVip && accountBalance >= totalPrice) {
    console.log("Покупка сделана, без скидки");
 } else {
    console.log("Недостаточно средств");
}

