console.log('Script loaded successfully');

welcomeSpeech();

function welcomeSpeech() {
    let userName = prompt("What is your name?") || "Guest";
    if (userName != '') {
        document.getElementById('user-greeting').textContent = userName;
    }
}

function sendMessage() {
    let message = document.getElementById('user-message').value;
    if (message != '') {
        alert("Message sent: " + message);
    } else {
        alert("Please enter a message before sending.");
    }
}

// --- form input ---
const form = document.getElementById("contactForm");
const output = document.getElementById("output");
const outNama = document.getElementById("outNama");
const outTanggal = document.getElementById("outTanggal");
const outGender = document.getElementById("outGender");
const outPesan = document.getElementById("outPesan");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Ambil nilai input
    const nama = document.getElementById("nama").value.trim();
    const tanggal = document.getElementById("tanggal").value.trim();
    const gender = document.querySelector('input[name="gender"]:checked')?.value || "-";
    const pesan = document.getElementById("pesan").value.trim();

    // Validasi input wajib
    if (nama === "" || tanggal === "" || pesan === "") {
        alert("Please fill in all required fields!");
        return;
    }

    // Update output
    outNama.textContent = nama;
    outTanggal.textContent = tanggal;
    outGender.textContent = gender;
    outPesan.textContent = pesan;

    // Tampilkan output
    output.classList.remove("hidden");
    alert("Thank you! Your message has been sent.");
});

