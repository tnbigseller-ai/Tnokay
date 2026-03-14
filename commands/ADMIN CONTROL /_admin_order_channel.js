/*CMD
  command: /admin_order_channel
  help: 
  need_reply: true
  auto_retry_time: 
  folder: ADMIN CONTROL 
  answer: please send channel username or id

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.setProperty("order_channel", message)

Bot.sendMessage("✅ Order channel saved")
