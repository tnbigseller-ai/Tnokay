/*CMD
  command: getScreenshot
  help: 
  need_reply: true
  auto_retry_time: 
  folder: 

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 
  group: 
CMD*/

// 1. Check if the amount exists first (prevents processing if session is dead)
let amount = User.getProperty("add_amount");
let admin = 6404295823;

if (!amount) {
  Bot.sendMessage("❌ Session expired. Please try again.");
  Bot.runCommand("/start");
  return; 
}

// 2. Check if the message actually contains a photo
if (!request.photo || request.photo.length === 0) {
  Bot.sendMessage("❌ Please send correct payment proof (image only).");
  return;
}

// 3. Get the file ID of the largest photo version
let fileId = request.photo[request.photo.length - 1].file_id;

// 4. Send to Admin
Api.sendPhoto({
  chat_id: admin,
  photo: fileId,
  caption:
    "💰 New Fund Request\n\n" +
    "👤 User: " + user.first_name +
    "\n🆔 User ID: " + user.telegramid + 
    "\n💵 Amount: ₹" + amount
});

// 5. Notify User and Cleanup
Bot.sendMessage("✅ Screenshot sent to admin.\nPlease wait for approval.");
User.setProperty("add_amount", null);
Bot.runCommand("/start");

