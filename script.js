function runCode() {
  const code = document.getElementById("code").value;
  const output = document.getElementById("output");

  output.textContent = "";

  try {
    if (code.includes("print")) {
      const match = code.match(/print\((.*)\)/);
      if (match) {
        output.textContent = eval(match[1]);
      }
    } else {
      output.textContent = "Program executed successfully.";
    }
  } catch (err) {
    output.textContent = err.toString();
  }
}

function clearOutput() {
  document.getElementById("output").textContent = "";
}
function goToLab() {
  window.location.href = "lab.html";
}

