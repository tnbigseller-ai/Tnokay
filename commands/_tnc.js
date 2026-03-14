/*CMD
  command: /tnc
  help: 
  need_reply: false
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 🧑‍💻 terms and conditions
  group: 
CMD*/

let msg = `╭━━━ 📄 *TERMS & POLICIES* ━━━╮

Please read the following rules
before using our services.

📌 *Service Rules*
┣ Orders cannot be cancelled
┣ No refunds after order starts
┣ Provide correct links only

⚠ *Important*
┣ Private accounts are not supported
┣ Username changes may cause drops
┣ Delivery time depends on service

By using this bot, you agree
to our terms and policies.

╰━━━━━━━━━━━━━━━━━━━━━━╯`

Bot.sendMessage(msg)
