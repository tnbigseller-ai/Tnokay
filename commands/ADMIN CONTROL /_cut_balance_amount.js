/*CMD
  command: /cut_balance_amount
  help: 
  need_reply: true
  auto_retry_time: 
  folder: ADMIN CONTROL 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let uid = User.getProperty("target_user")
let action = User.getProperty("balance_action")
let amount = parseFloat(message)

// VALIDATE USER ID
if(!uid){
Bot.sendMessage("❌ User ID not found")
return
}

// VALIDATE AMOUNT
if(isNaN(amount) || amount <= 0){
Bot.sendMessage("❌ Invalid amount")
return
}

// VALIDATE ACTION
if(action != "add" && action != "remove"){
Bot.sendMessage("❌ Invalid action")
return
}

// GET USER BALANCE RESOURCE
let res = Libs.ResourcesLib.anotherUserRes("balance", uid)

// UPDATE BALANCE
if(action == "add"){
res.add(amount)
}else{
res.remove(amount)
}

// ADMIN MESSAGE
let adminMsg =
"╭━━━ 💰 *BALANCE UPDATED* ━━━╮\n\n"+
"👤 *User ID* : `"+uid+"`\n"+
"⚙️ *Action* : "+(action == "add" ? "Add Balance" : "Cut Balance")+"\n"+
"💸 *Amount* : ₹"+amount+"\n\n"+
"╰━━━━━━━━━━━━━━━━━━━━━╯"

Bot.sendMessage(adminMsg,{parse_mode:"Markdown"})

// USER MESSAGE
let userMsg =
"╭━━━ 💳 *WALLET UPDATE* ━━━╮\n\n"+
"⚙️ *Action* : "+(action == "add" ? "Balance Added" : "Balance Deducted")+"\n"+
"💰 *Amount* : ₹"+amount+"\n\n"+
"📊 Your wallet balance has been updated.\n\n"+
"╰━━━━━━━━━━━━━━━━━━━━╯"

// SEND TO USER
Api.sendMessage({
chat_id: uid,
text: userMsg,
parse_mode: "Markdown"
})
