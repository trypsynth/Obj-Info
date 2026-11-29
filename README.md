# ObjInfo

This is an extremely simple [Hammerspoon 2](https://www.hammerspoon.org/2/) Spoon that allows you to get all the accessibility information about the currently focused UI element with the press of a single hotkey.

## Installation

Add the following line to your `init.js`:

```js
hs.spoons.use("ObjInfo", { source: "trypsynth/Obj-Info", hotkeys: "default" })
```

and reload your configuration. Hammerspoon 2 needs Accessibility permission for this Spoon to work.

## Hotkeys

* Control+Shift+F1: Show accessibility information about the currently focused UI element in a text field.

To use a different hotkey, pass your own instead of `"default"`:

```js
hs.spoons.use("ObjInfo", { source: "trypsynth/Obj-Info", hotkeys: { show: [["cmd", "alt"], "o"] } })
```
