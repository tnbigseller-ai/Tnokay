/*CMD
  command: addbal2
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

// 🔐 Admin check
let admin = Bot.getProperty("admin_id")
if(user.id.toString() != admin.toString()){
  return
}

// Remove command text
let text = message.replace("/addbalance ", "")
let data = text.split(" ")

if(data.length != 2){
  Bot.sendMessage("Usage:\nUSERID AMOUNT\n\nExample:\n6404295823 500")
  return
}

let userid = data[0]
let amount = parseFloat(data[1])

if(!userid || isNaN(amount) || amount <= 0){
  Bot.sendMessage("❌ Invalid UserID or Amount")
  return
}

// Add balance
let res = Libs.ResourcesLib.anotherUserRes("balance", userid)
res.add(amount)

// Notify admin
Bot.sendMessage("✅ Balance Added Successfully")

// 🔔 Notify user
Api.sendMessage({
  chat_id: userid,
  text:
  "💰 Balance Added Successfully!\n\n" +
  "Amount Added: ₹" + amount + "\n" +
  "Added By: Admin\n\n" +
  "Your new balance: ₹" + res.value()
})
