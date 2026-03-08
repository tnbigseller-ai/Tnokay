/*CMD
  command: /balance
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

let balance = Libs.ResourcesLib.userRes("balance")

// delete previous inline message
if(request.message){
Api.deleteMessage({
chat_id: chat.chatid,
message_id: request.message.message_id
})
}

// send business style balance card
Api.sendPhoto({
chat_id: chat.chatid,
photo: "https://t.me/bssbsjbsj/17?single",
caption:
"📤 *Balance Wallet*\n\n"+
"💰 *Available Balance:* ₹"+balance.value()+"\n\n"+
"⚡ Manage your funds and purchase premium scripts instantly.\n"+
"Secure • Fast • Reliable",
parse_mode:"Markdown",
reply_markup:{
inline_keyboard:[
[
{text:"⬅ Back to Menu",callback_data:"/start", style: "danger"}
]
]
}
})
