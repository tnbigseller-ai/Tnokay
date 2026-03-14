/*CMD
  command: /admin_set_api_key
  help: 
  need_reply: true
  auto_retry_time: 
  folder: ADMIN CONTROL 
  answer: Please Enter Your API Secret Key!

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.setProperty("api_url", message)

Bot.sendMessage("✅ API URL saved")
