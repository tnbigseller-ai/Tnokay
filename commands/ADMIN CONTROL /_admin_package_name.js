/*CMD
  command: /admin_package_name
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

User.setProperty("new_package_name", message)

Bot.sendMessage("Enter Description")

Bot.run({
command:"/admin_package_desc",
need_reply:true
})
