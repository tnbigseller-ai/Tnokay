/*CMD
  command: /get_code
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

let code = message.trim()

if(code.length < 10 || code.length > 20){
Bot.sendMessage(
"❌ *Invalid Redeem Code*\n\n"+
"🔐 Code must be between *10 - 20 characters*.\n"+
"Please enter a valid code.",
{parse_mode:"Markdown"}
)
return
}

let amount = User.getProperty("fund_amount")

if(!amount){
Bot.sendMessage("❌ Deposit amount not found.")
return
}

// save request for admin
Bot.setProperty("fund_"+user.telegramid, amount, "string")

let text =
"💳 *New Fund Deposit Request*\n"+
"━━━━━━━━━━━━━━━━━━\n\n"+
"👤 *User:* "+user.first_name+"\n"+
"🆔 *User ID:* `"+user.telegramid+"`\n\n"+
"💰 *Deposit Amount:* ₹"+amount+"\n"+
"🔐 *Redeem Code:* `"+code+"`\n\n"+
"━━━━━━━━━━━━━━━━━━\n"+
"⚡ Please review the request and take action."

Api.sendMessage({
chat_id: 6404295823,
text: text,
parse_mode:"Markdown",
reply_markup:{
inline_keyboard:[
[
{text:"✅ Approve Payment", callback_data:"/accept_fund "+user.telegramid}
],
[
{text:"❌ Reject Payment", callback_data:"/reject_fund "+user.telegramid}
]
]
}
})

Bot.sendMessage(
"⏳ *Request Submitted Successfully*\n\n"+
"💳 Your deposit request has been sent to *admin for verification*.\n\n"+
"🔔 You will be notified once the payment is approved or rejected.\n/start to go main menu",
{parse_mode:"Markdown"}
)
