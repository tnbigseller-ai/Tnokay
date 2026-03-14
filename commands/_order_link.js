/*CMD
  command: /order_link
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

User.setProperty("order_link", message)

// GET VALUES
let qty = parseInt(User.getProperty("order_qty"))
let pack = User.getProperty("selected_package")

if(!pack){
Bot.sendMessage("❌ Package not selected.")
return
}

// FIX PRICE
let pricePerK = parseFloat(pack.price)

if(isNaN(pricePerK)){
pricePerK = 0
}

// FIX QUANTITY
if(isNaN(qty) || qty <= 0){
Bot.sendMessage("❌ Invalid quantity.")
return
}

// CALCULATE PRICE
let price = (qty / 1000) * pricePerK

price = price.toFixed(2)

// SAVE ORDER PRICE
User.setProperty("order_price", parseFloat(price))

let msg =
"╭━━ 📦 *ORDER DETAILS* ━━╮\n\n"+
"📢 Service : "+pack.name+"\n"+
"🔢 Quantity : "+qty+"\n"+
"🔗 Link : "+message+"\n\n"+
"💰 Total Price : ₹"+price+"\n\n"+
"Confirm Order?\n"+
"╰━━━━━━━━━━━━━━━━━━╯"

Bot.sendInlineKeyboard([
[
{title:"✅ Confirm Order",command:"/order_confirm"}
],
[
{title:"❌ Cancel",command:"/start"}
]
],msg)
