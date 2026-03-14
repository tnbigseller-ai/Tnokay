/*CMD
  command: /admin_service_control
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

// ==============================
// DELETE PREVIOUS MESSAGE
// ==============================
if(request.message){
  Api.deleteMessage({
    chat_id: chat.chatid,
    message_id: request.message.message_id
  })
}

let services = Bot.getProperty("services") || []

if(services.length == 0){
Bot.sendMessage("❌ No services available.")
return
}

let buttons = []

for(let i = 0; i < services.length; i++){

let s = services[i]

buttons.push([
{title:"⚙️ "+s.name, command:"/admin_service_manage "+s.id}
])

buttons.push([
{title:"❌ Remove "+s.name, command:"/admin_service_remove "+s.id}
])

}

Bot.sendInlineKeyboard(buttons,"⚙️ *Select service to manage*\n\nChoose an action below.")
