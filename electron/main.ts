import { app, BrowserWindow, ipcMain } from "electron";
import path from "path";
import { registerIPCHandlers } from "./ipc";

const isDev = !app.isPackaged; // ← More reliable than NODE_ENV

function createWindow() {
	const win = new BrowserWindow({
		width: 1200,
		height: 800,
		webPreferences: {
			preload: path.join(__dirname, "preload.js"), // ← must resolve to dist/electron/preload.js
		},
	});

	console.log("Preload path:", path.join(__dirname, "preload.js"));

	if (isDev) {
		win.loadURL("http://localhost:5173");
		win.webContents.on("did-fail-load", (_, code, desc) => {
			console.error("Load failed:", code, desc);
		});
	} else {
		win.loadFile(path.join(__dirname, "../client/dist/index.html"));
	}
}

app.whenReady().then(() => {
	registerIPCHandlers();
	createWindow();
});

app.on("window-all-closed", () => {
	if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
	if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
