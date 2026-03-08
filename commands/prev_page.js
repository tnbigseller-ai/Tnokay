/*CMD
  command: prev_page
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

let page = User.getProperty("purchase_page")
User.setProperty("purchase_page", page - 1, "integer")

Bot.runCommand("show_purchase_page")
