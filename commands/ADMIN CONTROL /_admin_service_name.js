/*CMD
  command: /admin_service_name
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

User.setProperty("new_service_name", message)

Bot.sendMessage("Enter Package Name\n\nExample:\nTelegram Post Views")

Bot.run({
command:"/admin_package_name",
need_reply:true
})
