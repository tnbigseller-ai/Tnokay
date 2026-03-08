/*CMD
  command: /refr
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

// Check if this is a callback
var IS_CALLBACK = request && request.data;

// User balance
let balance = Libs.ResourcesLib.userRes("balance");

// Default referral bonus (admin can change)
let REF_BONUS = Bot.getProperty("ref_bonus") || 50; // Default ₹50

// =====================
// ADMIN: Set referral bonus
// =====================
const ADMIN_ID = 123456789; // <-- Replace with your Telegram ID

if (params && params.startsWith("set_ref_bonus_")) {
  if (user.id == ADMIN_ID) {
    let parts = params.split("_");
    if (parts.length >= 4) {
      let amount = parseFloat(parts[3]);
      if (!isNaN(amount)) {
        Bot.setProperty("ref_bonus", amount, "number");
        Bot.sendMessage("✅ Referral bonus updated to ₹" + amount);
      } else {
        Bot.sendMessage("❌ Invalid amount");
      }
    } else {
      Bot.sendMessage("❌ Invalid command format");
    }
  } else {
    Bot.sendMessage("❌ You are not authorized to set bonus");
  }
}

// =====================
// USER: Press 'Refer & Earn' button
// =====================
if (IS_CALLBACK && request.data == "refer") {

  // Delete previous message for clean UI
  if (request.message) {
    Api.deleteMessage({
      chat_id: request.message.chat_id,
      message_id: request.message.message_id
    });
  }

  // Generate referral link
  let referralLink = "https://t.me/" + Bot.name + "?start=" + user.telegramid;

  // Caption and inline keyboard
  let caption = "💌 *Refer & Earn*\n\n" +
                "Your referral link:\n" +
                "🔗 [Click to Copy](" + referralLink + ")\n\n" +
                "Earn ₹" + REF_BONUS + " for every new user who joins using your link!";

  let kb = {
    inline_keyboard: [
      [{ text: "📤 Copy & Share", url: referralLink }],
      [{ text: "⬅ Back to Menu", callback_data: "/start", style: "danger" }]
    ]
  };

  // Send referral card
  Api.sendPhoto({
    chat_id: user.telegramid,
    photo: "https://t.me/bssbsjbsj/17?single",
    caption: caption,
    parse_mode: "Markdown",
    reply_markup: kb
  });
}

// =====================
// HANDLE /start with referral
// =====================
if (params) {
  let referrerId = parseInt(params);
  if (!isNaN(referrerId) && referrerId != user.id) {
    let isUsed = User.getProperty("ref_used");

    if (!isUsed) {
      // Give bonus to both referrer and new user
      let referrerBalance = Libs.ResourcesLib.anotherUserRes("balance", referrerId);
      referrerBalance.add(REF_BONUS);
      balance.add(REF_BONUS);

      // Mark referral as used
      User.setProperty("ref_used", true, "boolean");

      Bot.sendMessage("🎉 You earned ₹" + REF_BONUS + " for using a referral link!");
      Bot.sendMessageToChat(referrerId, `💰 Your referral earned ₹${REF_BONUS}!`);
    }
  }
}
