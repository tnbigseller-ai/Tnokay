/*CMD
  command: /add_price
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

User.setProperty("new_price", message)

Api.sendMessage({
chat_id: chat.chatid,
text: "📤 Select type",
reply_markup:{
inline_keyboard:[
[{text:"Script", callback_data:"/save_script"}],
[{text:"File", callback_data:"save_file"}]
]
}
})
