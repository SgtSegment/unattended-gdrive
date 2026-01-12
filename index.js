const screenshot = require('screenshot-desktop');
const config = require("./config.json");
const fsp = require('fs/promises');
const fs = require('fs/promises');
const robotjs = require("@jitsi/robotjs");

console.log("Initialized. Directory set to: "+config.directory);

function cnslLog(str) {
    var date = new Date().toLocaleDateString('en-US', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit'
});
    console.log("[TICK EVENT] - " + date + " - "+str);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// robotjs.mouseClick("right");
async function tick() {
    // console.log("tick");
    var actionsData = await fs.readFile(config.directory+"/actions.json", 'utf8', function(){});
    var actions = JSON.parse(actionsData); 

    if (actions.doActions) {
        for (let i = 0; i < actions.actions.length; i++) {
            switch (actions.actions[i][0]) {
                case "mouse":
                    cnslLog("Moving mouse...");
                    if (actions.actions[i][1] == true)
                        robotjs.mouseClick("left");
                    else
                        robotjs.mouseClick("right");
                    break;
                case "keyboard":
                    cnslLog("Tapping a key...");
                    robotjs.keyTap(actions.actions[i][1]);
                    break;
                case "moveMouse":
                    cnslLog("Moving the mouse...");
                    robotjs.moveMouse(actions.actions[i][1], actions.actions[i][2]);
                    break;
                case "type":
                    cnslLog("Typing a string...");
                    for (let x = 0; x < actions.actions[i][1].length; x++) {
                        robotjs.keyTap(actions.actions[i][1][x]);
                    }
                    break;
                default:
                    console.log("Invalid!");
                    break;
            }
            await sleep(500);
        }
    }
    await sleep(500);
    if (actions.snapshot) {
        cnslLog("Taking a snapshot...");
        await screenshot({ format: 'png' })
            .then(img => {
                fs.writeFile(config.directory+'/screenshot.png', img);
                cnslLog("Saved snapshot!");
            });
    }
   
    if (actions.snapshot || actions.doActions) {
        actions.snapshot = false;
        actions.doActions = false;
        fs.writeFile(config.directory+'/actions.json', JSON.stringify(actions));
    }
    actions = null;
    actionsData = null;
    setTimeout(tick, 5000);
}
tick();

/* screenshot({ format: 'png' })
  .then(img => {
    fs.writeFileSync(config.directory+'/screenshot.png', img);
    console.log('Screenshot saved!');
  }) */