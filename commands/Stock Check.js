/*CMD
  command: Stock Check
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

function check(mode,duration){
  let s = Bot.getProperty("stock_" + mode + "_" + duration)
  if(!s){ return 0 }
  return s.length
}

Bot.sendMessage(
"📦 Live Stock\n\n" +
"7 day Subkey autoplay: " + check("autoplay","7") + "\n" +
"30 day Subkey autoplay: " + check("autoplay","30") + "\n" +
"7 day Subkey autoque: " + check("autoque","7") + "\n" +
"30 day Subkey autoque: " + check("autoque","30")
)
