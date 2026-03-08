/*CMD
  command: /view_package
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

// get package id from params
let id = params

if(!id){
Bot.sendMessage("❌ Invalid package ID")
return
}

// get package data
let data = Bot.getProperty("pkg_" + id)

if(!data){
Bot.sendMessage("❌ Package not found")
return
}

// delete previous message if callback
if(request.message){
Api.deleteMessage({
chat_id: chat.chatid,
message_id: request.message.message_id
})
}

// demo fallback
let demo = data.demo ? data.demo : "N/A"

// product page text
let text =
"🧾 *Product Invoice*\n\n"+
"🆔 *Package ID:* `"+id+"`\n"+
"📦 *Product:* "+data.name+"\n\n"+
"📝 *Description:*\n"+data.desc+"\n\n"+
"💰 *Price:* ₹"+data.price+"\n"+
"🤖 *Demo Bot:* "+demo+"\n\n"+
"━━━━━━━━━━━━━━━\n"+
"⚡ Instant delivery after purchase\n"+
"🔐 Secure transaction\n"+
"💼 Professional support available"

// send product page
Api.sendPhoto({
chat_id: chat.chatid,
photo: "https://t.me/bssbsjbsj/17",
caption: text,
parse_mode: "Markdown",
reply_markup:{
inline_keyboard:[
[
{text:"🛒 Buy Now • ₹"+data.price, callback_data:"/confirm_buy "+id, style: "success"}
],
[
{text:"⬅ Back to Store", callback_data:"/buy", style: "danger"}
]
]
}
})
