/*CMD
  command: /smm
  help: 
  need_reply: false
  auto_retry_time: 
  folder: MENU CONTROL

  <<ANSWER

  ANSWER

  <<KEYBOARD

  KEYBOARD
  aliases: 📢 smm service
  group: 
CMD*/

let services = Bot.getProperty("services") || [];

let buttons = [];

for (let i in services) {
  let s = services[i];

  buttons.push([
    { 
      // This displays ONLY the service name
      title: s.name, 
      command: "/service_select " + s.id 
    }
  ]);
}

// Check if there are any services to show
if (buttons.length === 0) {
  Bot.sendMessage("❌ No services available at the moment.");
} else {
  Bot.sendInlineKeyboard(
    buttons,
    "📢 *Welcome to SMM Services*\n\nPlease choose a service below."
  );
}

