/*CMD
  command: /rate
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

// 1. Get the current data
let selectedPack = User.getProperty("selected_package");
let services = Bot.getProperty("services");
let userRating = params; // Assume params is "5"

// 2. Find and update the specific package in the master list
for (let s of services) {
  let p = s.packages.find(p => p.name === selectedPack.name);
  if (p) {
    if (!p.ratings_count) { p.ratings_count = { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 }; }
    
    // Increment the specific star count
    p.ratings_count[userRating] += 1;
    break;
  }
}

// 3. Save back to Global Property so it updates for all users
Bot.setProperty("services", services, "json");
Bot.sendMessage("✅ Thank you for rating this service " + userRating + " stars!");

