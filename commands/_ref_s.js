/*CMD
  command: /ref_s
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

Api.sendMessage({
chat_id: chat.chatid,
text: "*Welcome to Ref-Control:*",
reply_markup:{
inline_keyboard:[
[{text:"🔴 Turn Of", callback_data:"/refof"}],
[{text:"🟢 Turn On", callback_data:"/refon"}]
]
}
})
