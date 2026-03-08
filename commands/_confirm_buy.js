/*CMD
  command: /confirm_buy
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

// get package id safely
let id = params ? params : null

if(!id){
Bot.sendMessage("❌ Invalid product")
return
}

// get package data
let data = Bot.getProperty("pkg_" + id)

if(!data){
Bot.sendMessage("❌ Product not found")
return
}

// user balance
let balance = Libs.ResourcesLib.userRes("balance")

// convert price safely
let price = parseFloat(data.price)
if(!price){ price = 0 }

// check balance
if(balance.value() < price){

if(request && request.callback_query){
Api.answerCallbackQuery({
callback_query_id: request.callback_query.id,
text: "❌ Not enough balance",
show_alert: true
})
}else{
Bot.sendMessage("❌ Not enough balance")
}

return
}

// delete previous message safely
if(request && request.message && request.message.message_id){
Api.deleteMessage({
chat_id: chat.chatid,
message_id: request.message.message_id
})
}

// confirmation text
let text =
"🧾 *Purchase Confirmation*\n\n"+
"📦 *Product:* " + (data.name || "N/A") + "\n"+
"💰 *Price:* ₹" + price + "\n\n"+
"💳 *Your Balance:* ₹" + balance.value() + "\n\n"+
"━━━━━━━━━━━━━━━\n"+
"⚡ Instant delivery after payment\n"+
"🔐 Secure purchase system\n"+
"📦 Product will be delivered immediately\n\n"+
"❓ *Do you want to confirm this purchase?*"

// send photo message
Api.sendPhoto({
chat_id: chat.chatid,
photo: "https://t.me/bssbsjbsj/17",
caption: text,
parse_mode: "Markdown",
reply_markup:{
inline_keyboard:[
[
{ text:"✅ Confirm Purchase", callback_data:"/deliver " + id, style: "success" }
],
[
{ text:"❌ Cancel", callback_data:"/buy", style: "danger" }
]
]
}
})
