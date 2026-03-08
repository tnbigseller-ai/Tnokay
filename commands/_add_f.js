/*CMD
  command: /add_f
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

// delete previous message safely (for callback buttons)
if(request.message){
Api.deleteMessage({
chat_id: chat.chatid,
message_id: request.message.message_id
})
}

Bot.sendMessage(
"💳 *Add Funds*\n\n"+
"Enter the amount you want to add.\n\n"+
"Example: `10`",
{parse_mode:"Markdown"}
)

Bot.runCommand("/get_amount")
