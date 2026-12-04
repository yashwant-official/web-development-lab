

function formatName(name) {
    return name
        .trim()
        .toLowerCase()
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}


function createSlug(text) {
    return text
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}


function truncateText(text, limit) {
    if (text.length <= limit) {
        return text;
    }

    return `${text.slice(0, limit)}...`;
}


function maskEmail(email) {
    const [username, domain] = email.split("@");

    if (!domain || !username) {
        return "Invalid email";
    }

    const visiblePart = username.slice(0, 2);

    return `${visiblePart}****@${domain}`;
}


const name = formatName("  yashwant kumar  ");
const slug = createSlug("My First Portfolio Website!");
const truncated = truncateText(
    "JavaScript is a powerful programming language",
    20
);
const email = maskEmail("yashwant@gmail.com");


document.getElementById("nameResult").textContent = name;
document.getElementById("slugResult").textContent = slug;
document.getElementById("truncateResult").textContent = truncated;
document.getElementById("emailResult").textContent = email;
