# unattended-gdrive
the most niche program you will ever find. literally created so i can download hytale while im at school lmao (my school doesn't allow remote pc control apps)

unattended control of your WINDOWS PC using the Google Drive windows app and this Node.JS app.

this is VERY laggy as it constantly syncs from your pc to google drive and vice versa which is NOT intended for constant streaming. this can be only be used for running basic functions on your computer

*(and dont be an asshole, use this responsibly)*

## setup
`1.)` Install the Google Drive windows app

`2.)` Set up a directory in Google Drive with the files found in the `example` folder of this project.

`3.)` Set `directory` in `config.json` to the path of this Google Drive directory (e.x: G:/My Drive/Remote)

`4.)` your basic `npm i` and `node index` commands.

## how to control
all the controlling happens in `actions.json`. every 5 seconds, the script will attempt to read `actions.json` and check if the `snapshot` and/or `doActions` variable has changed. If `snapshot` is true, the script will take a screenshot and save it to `screenshot.png` in the directory you set in `config.json`. If `doActions` is true, the script will go through all the arrays in the `actions` array and execute the commands **in order**. Screenshots would be taken after actions are completed.

there are 4 types of commands you can do, each with their own specific parameter.

### `"mouse"`

Params: (bool)

If the bool is true, it left clicks. If not, it right clicks.

### `"keyboard"`
Params: (string)

It will tap the key defined in string. I don't use robotjs often so I don't know how this function works with more than one character, but I assume it wouldn't.

### `"type"`
Params: (string)

It will type the string out on your keyboard.

### `"moveMouse"`
Params: (x:number, y:number)

Will move the mouse to position (x, y).


An example of `actions.json` can be found below:
```json
{
    "snapshot": true,
    "doActions": true,
    "actions": [
        [
            "moveMouse",
            500,
            700
        ],
        [
            "mouse",
            true
        ],
        [
            "type",
            "typing stuff..."
        ]
    ]
}
```
