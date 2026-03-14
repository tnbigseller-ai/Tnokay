/*CMD
  command: /admin_balance_amount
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

let amount = parseFloat(message)

let action = User.getProperty("balance_action")

if(isNaN(amount)){
Bot.sendMessage("❌ Invalid amount")
return
}

let res = Libs.ResourcesLib.anotherUserRes("balance", uid)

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
"📊 Your wallet balance has been updated.\n"+
"Thank you for using our panel.\n\n"+
"╰━━━━━━━━━━━━━━━━━━━━╯"

Api.sendMessage({
chat_id: uid,
text: userMsg,
parse_mode: "Markdown"
})
