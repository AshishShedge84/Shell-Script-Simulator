let currentDir = "/home/user";

function runScript() {
  const inputBox = document.getElementById('scriptInput');
  const input = inputBox.value.trim();
  const outputArea = document.getElementById('outputArea');

  if (!input) return;

  let output = '';
  const timestamp = new Date().toLocaleTimeString();

  if (input.startsWith("echo")) {
    const match = input.match(/echo\s+["']?(.+)["']?$/);
    output = match ? match[1] : 'Syntax error in echo';
  } else if (input === "ls") {
    output = "file1.txt\nfile2.sh\nfolder/";
  } else if (input === "pwd") {
    output = currentDir;
  } else if (input.startsWith("cd")) {
    const match = input.match(/cd\s+(.+)/);
    if (match) {
      let dir = match[1].trim();
      if (dir === "..") {
        // Go up one directory
        currentDir = currentDir.replace(/\/[^\/]+$/, "") || "/";
      } else if (dir.startsWith("/")) {
        currentDir = dir;
      } else {
        currentDir = currentDir.replace(/\/$/, "") + "/" + dir;
      }
      output = `Changed directory to ./${dir}`;
    } else {
      output = "No directory specified.";
    }
  } else if (input.startsWith("mkdir")) {
    const match = input.match(/mkdir\s+(.+)/);
    output = match ? `Directory '${match[1]}' created.` : "No folder name provided.";
  } else if (input.startsWith("rm")) {
    const match = input.match(/rm\s+(.+)/);
    output = match ? `'${match[1]}' deleted.` : "No file or folder name specified.";
  } else if (input === "whoami") {
    output = "user123";
  } else if (input === "date") {
    output = new Date().toString();
  } else if (input === "clear") {
    outputArea.textContent = '';
    inputBox.value = '';
    return;
  } else {
    output = "Command not recognized or not supported in this demo.";
  }

  outputArea.textContent += `$ ${input}\n${output}\n\n`;
  inputBox.value = '';
  outputArea.scrollTop = outputArea.scrollHeight;
}

// 🖱 Run on Enter key
document.getElementById('scriptInput').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
        runScript();
      }
    });