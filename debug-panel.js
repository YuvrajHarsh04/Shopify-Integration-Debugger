// Create Debug Panel UI
const panel = document.createElement("div");
panel.id = "debug-panel";
panel.style.position = "fixed";
panel.style.bottom = "20px";
panel.style.right = "20px";
panel.style.width = "300px";
panel.style.height = "400px";
panel.style.overflowY = "auto";
panel.style.background = "#111";
panel.style.color = "white";
panel.style.padding = "10px";
panel.style.borderRadius = "10px";
panel.style.fontSize = "12px";
panel.style.zIndex = 9999;

panel.innerHTML = `
    <h3 style="margin-top:0;">Debug Panel</h3>
    <button onclick="simulate404()" class="dbg-btn">Simulate 404 Error</button>
    <button onclick="simulateTimeout()" class="dbg-btn">Simulate Timeout</button>
    <button onclick="simulateInvalidJSON()" class="dbg-btn">Invalid JSON</button>
    <button onclick="simulateThemeConflict()" class="dbg-btn">Theme Conflict</button>
    <button onclick="simulateScriptFailure()" class="dbg-btn">Script Load Failure</button>
    <hr>
    <div id="debug-log"></div>
`;

document.body.appendChild(panel);

// Logging helpers
function writeLog(type, message, data) {
    const log = document.getElementById("debug-log");
    let color = type === "error" ? "red" : (type === "success" ? "lightgreen" : "yellow");
    log.innerHTML += `<p style="color:${color};"><b>${type.toUpperCase()}:</b> ${message}<br>${JSON.stringify(data)}</p>`;
}

function logError(msg, data) { writeLog("error", msg, data); }
function logInfo(msg, data) { writeLog("info", msg, data); }
function logSuccess(msg, data) { writeLog("success", msg, data); }
