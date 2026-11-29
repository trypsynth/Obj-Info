module.exports = {
	bindings: {
		show: { pressed: showObjectInfo, message: "Show focused element info" }
	},
	defaultHotkeys: { show: [["ctrl", "shift"], "f1"] }
}

function describeNativeObjects(key, value) {
	const isNativeObject = value && typeof value === "object" && !Array.isArray(value) && Object.getPrototypeOf(value) !== Object.prototype
	return isNativeObject ? String(value) : value
}

function showObjectInfo() {
	const element = hs.ax.focusedElement()
	if (!element) {
		hs.ui.alert("No focused element").show()
		return
	}
	const info = {}
	for (const name of element.attributeNames()) info[name] = element.attributeValue(name)
	hs.ui.textPrompt("Object Information")
		.informativeText("Info")
		.defaultText(JSON.stringify(info, describeNativeObjects, 2))
		.show()
}
