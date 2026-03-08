/*CMD
  command: set_reseller_price_for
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

let target = Bot.getProperty("set_reseller_price_for");

if (!target) {
  Bot.sendMessage("No reseller selected ❌\nUse /addresell USER_ID first.");
  return;
}

let lines = message.split("\n");
let successCount = 0;
let summary = "<b>Price Update Summary for " + target + ":</b>\n";

for (let i = 0; i < lines.length; i++) {
  let line = lines[i].trim();
  if (!line) continue;

  if (line.includes("-")) {
    let data = line.split("-");
    let type = data[0].trim();
    let price = parseFloat(data[1].trim());

    if (!isNaN(price) && price >= 0) {
      Bot.setProperty("reseller_price_" + type + "_" + target, price, "float");
      summary += "✅ " + type + ": " + price + "\n";
      successCount++;
    } else {
      summary += "❌ " + type + ": Invalid Price\n";
    }
  }
}

if (successCount > 0) {
  Bot.sendMessage(summary + "\nSuccessfully updated " + successCount + " items.");
  // CLEAN UP: Clear the target so the next time you use it, it's fresh
  Bot.setProperty("set_reseller_price_for", null, "string");
} else {
  Bot.sendMessage("Wrong format ❌\nPlease send like:\n7dayNa-150\n30dayNa-300\n\n(Try again by using /addresell)");
}

