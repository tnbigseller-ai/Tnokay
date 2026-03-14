/*CMD
  command: /order_confirm
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// ==============================
// DELETE PREVIOUS MESSAGE
// ==============================
if(request.message){
  Api.deleteMessage({
    chat_id: chat.chatid,
    message_id: request.message.message_id
  })
}

let balance = Libs.ResourcesLib.userRes("balance")

let price = User.getProperty("order_price")

// FIX PRICE
price = parseFloat(price)

if(isNaN(price) || price <= 0){
Bot.sendMessage("❌ Invalid order price.")
return
}

// CHECK BALANCE
if(balance.value() < price){
Bot.sendMessage("❌ Insufficient balance.\n\n💰 Your Balance: ₹" + balance.value().toFixed(2))
return
}

// REMOVE BALANCE
balance.remove(price)

Bot.runCommand("/order_api")
