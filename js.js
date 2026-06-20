// Page load aagumbothu Local Storage-la irukka data-va eduthu set panna
document.addEventListener("DOMContentLoaded", () => {
    let savedName = localStorage.getItem("profileName");
    let savedImgUrl = localStorage.getItem("profileImg");
    let savedDesc = localStorage.getItem("profileDesc");

    if (savedName && savedImgUrl && savedDesc) {
        document.getElementById("i1").value = savedName;
        document.getElementById("i2").value = savedImgUrl;
        document.getElementById("i3").value = savedDesc;

        document.getElementById("p1").innerHTML = savedName;
        document.getElementById("pic").src = savedImgUrl;
        document.getElementById("p2").innerHTML = savedDesc;
    }

    // Theme Load
    let savedTheme = localStorage.getItem("profileTheme");
    if (savedTheme === "dark") {
        document.body.setAttribute("data-bs-theme", "dark");
        document.getElementById("profileCard").classList.add("pdf-dark-bg"); // PDF-kaga background add panrom
        document.getElementById("darkModeBtn").classList.add("active");
        document.getElementById("lightModeBtn").classList.remove("active");
        document.getElementById("p2").classList.replace("text-muted", "text-light-50");
    }
});

function generateProfile() {
    let name = document.getElementById("i1").value.trim();
    let imgUrl = document.getElementById("i2").value.trim();
    let desc = document.getElementById("i3").value.trim();
    
    let isValid = true;

    if (name === "") {
        document.getElementById("s1").innerHTML = "Name is required";
        isValid = false;
    } else {
        document.getElementById("s1").innerHTML = "";
    }

    if (imgUrl === "") {
        document.getElementById("s2").innerHTML = "Image URL is required";
        isValid = false;
    } else {
        document.getElementById("s2").innerHTML = "";
    }

    if (desc === "") {
        document.getElementById("s3").innerHTML = "Description is required";
        isValid = false;
    } else {
        document.getElementById("s3").innerHTML = "";
    }

    if (isValid) {
        document.getElementById("p1").innerHTML = name;
        document.getElementById("pic").src = imgUrl;
        document.getElementById("p2").innerHTML = desc;

        localStorage.setItem("profileName", name);
        localStorage.setItem("profileImg", imgUrl);
        localStorage.setItem("profileDesc", desc);
    }
}

// PDF Download Functionality
function downloadPDF() {
    const element = document.getElementById("profileCard");
    const name = document.getElementById("p1").innerText || "profile";

    // PDF Configuration Options
    const opt = {
        margin:       15,
        filename:     `${name.replace(/\s+/g, '_')}_card.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { 
            scale: 2, 
            useCORS: true, // Online image links PDF-la correct-a download aaga idhu mandatory!
            logging: false 
        },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // html2pdf use panni save pandrom
    html2pdf().set(opt).from(element).save();
}

// Bootstrap Core Scheme Switch Logic
let darkModeBtn = document.getElementById("darkModeBtn");
let lightModeBtn = document.getElementById("lightModeBtn");

darkModeBtn.addEventListener("click", function() {
    document.body.setAttribute("data-bs-theme", "dark");
    document.getElementById("profileCard").classList.add("pdf-dark-bg");
    darkModeBtn.classList.add("active");
    lightModeBtn.classList.remove("active");
    document.getElementById("p2").classList.replace("text-muted", "text-light-50");
    localStorage.setItem("profileTheme", "dark");
});

lightModeBtn.addEventListener("click", function() {
    document.body.removeAttribute("data-bs-theme");
    document.getElementById("profileCard").classList.remove("pdf-dark-bg");
    lightModeBtn.classList.add("active");
    darkModeBtn.classList.remove("active");
    document.getElementById("p2").classList.replace("text-light-50", "text-muted");
    localStorage.setItem("profileTheme", "light");
});

// Clear Form Triggers 
let clearBtn = document.getElementById("clear");
clearBtn.addEventListener("click", function() {
    document.getElementById("i1").value = "";
    document.getElementById("i2").value = "";
    document.getElementById("i3").value = "";
    
    document.getElementById("s1").innerHTML = "";
    document.getElementById("s2").innerHTML = "";
    document.getElementById("s3").innerHTML = "";

    document.getElementById("p1").innerHTML = "Your Name";
    document.getElementById("pic").src = "https://cdn-icons-png.flaticon.com/512/149/149071.png";
    document.getElementById("p2").innerHTML = "Your awesome description will appear right here once you generate it.";

    localStorage.removeItem("profileName");
    localStorage.removeItem("profileImg");
    localStorage.removeItem("profileDesc");
});