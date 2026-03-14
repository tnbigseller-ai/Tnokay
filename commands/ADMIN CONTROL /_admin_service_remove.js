/*CMD
  command: /admin_service_remove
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

let id = params

let services = Bot.getProperty("services") || []

services = services.filter(s => String(s.id) != String(id))

Bot.setProperty("services", services, "json")

Bot.sendMessage("✅ Service removed successfully.")
