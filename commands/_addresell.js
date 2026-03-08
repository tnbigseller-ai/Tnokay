/*CMD
  command: /addresell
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

// Support both /addresell and /Addresell
let input = message.toLowerCase().replace("/addresell", "").trim();

if (!input) {
  Bot.sendMessage("❌ Error: No ID found.\nUsage: `/addresell 6404295823`\n(Space between command and ID)");
  return;
}

let targetId = input.split(" ")[0];

if (isNaN(targetId) || targetId.length < 5) {
  Bot.sendMessage("❌ Invalid User ID: `" + targetId + "`");
  return;
}

Bot.setProperty("reseller_" + targetId, true, "boolean");
Bot.setProperty("set_reseller_price_for", targetId, "string");

// --- THIS IS THE KEY FIX ---
// This tells the bot: "The very next message from me should run the 'set_reseller_price_for' script"
Bot.runCommand("set_reseller_price_for"); 

Bot.sendMessage(
  "✅ **User " + targetId + " is now a Reseller.**\n\n" +
  "**NOW: Send the prices immediately in this format:**\n\n" +
  "7dayNa-150\n" +
  "30dayNa-300\n" +
  "7dayCk-120\n" +
  "30dayCk-250"
);

