/*CMD
  command: /admin_set_api_url
  help: 
  need_reply: true
  auto_retry_time: 
  folder: ADMIN CONTROL 
  answer: Please Enter API Url!

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

Bot.setProperty("api_key", message)

Bot.sendMessage("✅ API Key saved")
