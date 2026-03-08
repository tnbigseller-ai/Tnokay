/*CMD
  command: /accept_fund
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

let uid = params

if(!uid){
return
}

// get stored amount
let amount = Bot.getProperty("fund_" + uid)

if(!amount){

if(request && request.callback_query){
Api.answerCallbackQuery({
callback_query_id: request.callback_query.id,
text: "❌ Request not found or already processed",
show_alert: true
})
}

return
}

// convert amount
amount = parseFloat(amount)

// add balance
Libs.ResourcesLib.anotherUserRes("balance", uid).add(amount)

// notify user
Api.sendMessage({
chat_id: uid,
text:
"✅ *Deposit Approved*\n\n"+
"💰 Amount Added: ₹" + amount,
parse_mode: "Markdown"
})

// delete request
Bot.setProperty("fund_" + uid, null)

// admin notification only
Bot.sendMessage(
"✅ Payment Approved\n\n"+
"👤 User ID: " + uid + "\n"+
"💰 Amount: ₹" + amount
)
