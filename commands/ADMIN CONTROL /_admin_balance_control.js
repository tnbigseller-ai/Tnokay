/*CMD
  command: /admin_balance_control
  help: 
  need_reply: false
  auto_retry_time: 
  folder: ADMIN CONTROL 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

if(user.telegramid != Bot.getProperty("single_admin_id")){
  return Api.sendMessage({text:"❌ You are not authorized!"});
}

// ==============================
// DELETE PREVIOUS MESSAGE
// ==============================
if(request.message){
  Api.deleteMessage({
    chat_id: chat.chatid,
    message_id: request.message.message_id
  })
}

Bot.sendInlineKeyboard([
[{title:"➕ Add Balance",command:"/admin_add_balance"}],
[{title:"➖ Cut Balance",command:"/cut_balance_user"}]
],"Balance Control")
