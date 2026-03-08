/*CMD
  command: removebal2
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

let admin = Bot.getProperty("admin_id")
if(user.id.toString() != admin.toString()){
  return
}

let data = message.split(" ")

if(data.length != 2){
  Bot.sendMessage("❌ Invalid format.\nExample:\n6404295823 200")
  return
}

let userid = data[0]
let amount = parseFloat(data[1])

if(isNaN(amount) || amount <= 0){
  Bot.sendMessage("❌ Invalid amount")
  return
}

let res = Libs.ResourcesLib.anotherUserRes("balance", userid)

// Prevent negative balance
if(res.value() < amount){
  Bot.sendMessage("❌ User balance is lower than removal amount")
  return
}

res.remove(amount)

Bot.sendMessage("✅ Balance Removed Successfully")

Api.sendMessage({
  chat_id: userid,
  text:
  "➖ Balance Deducted!\n\n" +
  "Amount Removed: ₹" + amount +
  "\nRemoved By: Admin\n\n" +
  "New Balance: ₹" + res.value()
})
