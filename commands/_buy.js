/*CMD
  command: /buy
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

// delete previous inline message safely
if(request.message){
Api.deleteMessage({
chat_id: chat.chatid,
message_id: request.message.message_id
})
}

// get packages list
let list = Bot.getProperty("packages")

// if no packages
if(!list || list.length == 0){

Api.sendPhoto({
chat_id: chat.chatid,
photo: "https://t.me/bssbsjbsj/17?single",
caption:
"🛒 *Digital Script Store*\n\n"+
"Currently no scripts or files are available in the store.\n\n"+
"Please check back later for premium resources.",
parse_mode:"Markdown",
reply_markup:{
inline_keyboard:[
[
{text:"⬅ Back to Menu",callback_data:"/start", style: "danger"}
]
]
}
})

return
}

// create buttons
let buttons = []

for(let i = 0; i < list.length; i++){

let data = Bot.getProperty("pkg_" + list[i])

if(!data){ continue }

buttons.push([
{
text:"📦 "+data.name+" • ₹"+data.price,
callback_data:"/view_package "+list[i], style: "primary"
}
])

}

// navigation button
buttons.push([
{text:"⬅ Back to Menu",callback_data:"/start", style: "danger"}
])

// send store page
Api.sendPhoto({
chat_id: chat.chatid,
photo: "https://t.me/bssbsjbsj/17?single",
caption:
"🛒 *Script & File Marketplace*\n\n"+
"Browse our collection of premium scripts and digital tools.\n\n"+
"⚡ Instant delivery\n"+
"🔐 Secure purchase\n"+
"💼 Professional quality\n\n"+
"👇 Select a product below:",
parse_mode:"Markdown",
reply_markup:{
inline_keyboard: buttons
}
})
