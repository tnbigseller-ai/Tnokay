/*CMD
  command: /mypurchases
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

// delete previous message safely
if(request.message){
Api.deleteMessage({
chat_id: chat.chatid,
message_id: request.message.message_id
})
}

// get purchases
let list = User.getProperty("purchases")

// handle empty purchases
if(!list || list.length == 0){

Api.sendPhoto({
chat_id: chat.chatid,
photo: "https://t.me/bssbsjbsj/17",
caption:
"📦 *Purchase History*\n\n"+
"You have not purchased any scripts or files yet.\n\n"+
"🛒 Explore our premium store and start building your collection today.",
parse_mode:"Markdown",
reply_markup:{
inline_keyboard:[
[
{text:"🛒 Browse Store",callback_data:"/buy", style: "primary"}
],
[
{text:"⬅ Back to Menu",callback_data:"/start", style: "danger"}
]
]
}
})

return
}

// build purchase list
let text =
"📦 *Your Purchase Library*\n\n"+
"Here are the scripts and files you own:\n\n"

for(let i = 0; i < list.length; i++){

let item = list[i]

if(typeof item === "string"){
text += "🔹 "+item+"\n"
}else{
text += "🔹 "+item.name+" (ID: "+item.id+")\n"
}

}

text += "\n💼 Thank you for supporting our store."

// send purchase dashboard
Api.sendPhoto({
chat_id: chat.chatid,
photo: "https://t.me/bssbsjbsj/17",
caption: text,
parse_mode:"Markdown",
reply_markup:{
inline_keyboard:[
[
{text:"🛒 Buy More",callback_data:"/buy", style: "primary"},
{text:"💰 Balance",callback_data:"/balance", style: "primary"}
],
[
{text:"🗑 Clear Purchase History",callback_data:"/clear_history", style: "success"}
],
[
{text:"⬅ Back to Menu",callback_data:"/start", style: "danger"}
]
]
}
})
