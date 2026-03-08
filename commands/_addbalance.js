/*CMD
  command: /addbalance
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

if(user.telegramid != Bot.getProperty("single_admin_id")){
  return Api.sendMessage({text:"❌ You are not admin! 🤡🤡💩"});
}

// Split command arguments
let args = message.split(" ");

// Check if correct usage
if (args.length < 3) {
  Bot.sendMessage("Usage:\n`/addbalance user_id amount`", {parse_mode: "Markdown"});
  return;
}

// Extract user ID and amount
let userId = args[1];
let amount = parseFloat(args[2]);

// Validate amount
if (isNaN(amount) || amount <= 0) {
  Bot.sendMessage("❌ *Invalid amount.* Please enter a positive number.", {parse_mode: "Markdown"});
  return;
}

// Add balance to the user resource
let res = Libs.ResourcesLib.anotherUserRes("balance", userId);
res.add(amount);

// Professional notification message
let notifyMsg = "💰 *Balance Update*\n\n" +
                "Dear User,\n\n" +
                "Your account has been credited with: *₹" + amount + "*\n" +
                "Added by Admin ✅\n\n" +
                "Thank you for using our service!";

// Notify the user directly via Text
try {
  Api.sendMessage({
    chat_id: userId,
    text: notifyMsg,
    parse_mode: "Markdown"
  });
} catch (e) {
  // Logic reaches here if the user hasn't started the bot or ID is wrong
  Bot.sendMessage("⚠️ *Note:* User was credited, but notification failed (User may have blocked the bot).", {parse_mode: "Markdown"});
}

// Notify the admin of success
Bot.sendMessage("✅ Balance of *₹" + amount + "* added successfully to user ID: `" + userId + "`", {parse_mode: "Markdown"});

