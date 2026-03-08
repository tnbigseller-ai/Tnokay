/*CMD
  command: Live Chat Support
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

Bot.sendMessage(
  "🎧 *Support Center*\n\n" +
  "Please send your message or screenshot.\n" +
  "To cancel: /cancelsupport",
  { parse_mode: "Markdown" }
)

// Enable support mode
User.setProperty("support_mode", true, "boolean")

// Wait for next message
Bot.runCommand("support_message")
