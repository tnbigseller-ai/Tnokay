/*CMD
  command: /admin_package_max
  help: 
  need_reply: true
  auto_retry_time: 
  folder: ADMIN CONTROL 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

let max = parseInt(message)

if(isNaN(max)){
Bot.sendMessage("❌ Invalid maximum order.")
return
}

User.setProperty("new_package_max", max)

Bot.sendMessage("Enter API Service ID\n\nExample: 1234")

Bot.runCommand("/admin_save_package_api")
