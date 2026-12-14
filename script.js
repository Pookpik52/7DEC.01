const members = [
    {
        name: "7DEC",
        initial: "7D",
        role: "RAPPER / ARTIST",
        genre: "HIP-HOP / DRILL",
        bio: "Different flow. Different energy.",

        image: "images/SeveDec.png",


        socials: {
            instagram: "https://instagram.com/YOUR_USERNAME",
            spotify: "https://open.spotify.com/artist/YOUR_ID",
            soundcloud: "https://soundcloud.com/YOUR_USERNAME",
            youtube: "https://youtube.com/@YOUR_USERNAME"
        }
    },

    {
        name: "7DEC",
        initial: "7D",
        role: "RAPPER / ARTIST",
        genre: "HIP-HOP / DRILL",
        bio: "Different flow. Different energy.",

        image: "images/SeveDec.png",

        socials: {
            instagram: "https://instagram.com/YOUR_USERNAME",
            spotify: "",
            soundcloud: "https://soundcloud.com/YOUR_USERNAME",
            youtube: ""
        }
    },

    {
        name: "7DEC",
        initial: "7D",
        role: "RAPPER / ARTIST",
        genre: "HIP-HOP / DRILL",
        bio: "Different flow. Different energy.",

        image: "images/SeveDec.png",


        socials: {
            instagram: "https://instagram.com/YOUR_USERNAME",
            spotify: "",
            soundcloud: "https://soundcloud.com/YOUR_USERNAME",
            youtube: ""
        }
    },

    {
        name: "7DEC",
        initial: "7D",
        role: "RAPPER / ARTIST",
        genre: "HIP-HOP / DRILL",
        bio: "Different flow. Different energy.",

        image: "images/SeveDec.png",


        socials: {
            instagram: "https://instagram.com/YOUR_USERNAME",
            spotify: "",
            soundcloud: "",
            youtube: ""
        }
    }
];


//SOCIAL CONFIG นะงับ

const socialConfig = {
    instagram: {
        label: "INSTAGRAM",
        icon: "◎"
    },
    spotify: {
        label: "SPOTIFY",
        icon: "♫"
    },
    soundcloud: {
        label: "SOUNDCLOUD",
        icon: "☁"
    },
    youtube: {
        label: "YOUTUBE",
        icon: "▶"
    }
};



const grid = document.getElementById("members-grid");

document.getElementById("member-count").textContent =
    `${String(members.length).padStart(2, "0")} MEMBERS`;

members.forEach((member, index) => {

    const card = document.createElement("div");

    card.className = "member-card";

    const image = document.createElement("img");

    image.src = member.image;
    image.alt = member.name;

    image.onerror = () => {
        image.remove();
        const fallback = document.createElement("span");
        fallback.className = "member-initial";
        fallback.textContent = member.initial;
        card.querySelector(".member-image").appendChild(fallback);
    };

    card.innerHTML = `
        <div class="member-image"></div>

        <div class="member-details">
            <p class="member-number">MEMBER 0${index + 1}</p>
            <h3 class="member-name">${member.name}</h3>
            <p class="member-role">${member.role}</p>
            <p class="view-profile">VIEW PROFILE ↗</p>
        </div>
    `;

    card.querySelector(".member-image").appendChild(image);

    card.addEventListener("click", () => {
        openContact(member);
    });

    grid.appendChild(card);

});


// เปิดคอนแทค


const modal = document.getElementById("modal");

function openContact(member) {

    document.getElementById("modal-name").textContent = member.name;
    document.getElementById("modal-role").textContent = member.role;
    document.getElementById("modal-bio").textContent = member.bio;
    document.getElementById("modal-genre").textContent = member.genre;

    // PROFILE IMAGE

    const imageBox = document.getElementById("modal-image");

    imageBox.innerHTML = "";

    const img = document.createElement("img");

    img.src = member.image;
    img.alt = member.name;

    img.onerror = () => {
        imageBox.innerHTML = `<span>${member.initial}</span>`;
    };

    imageBox.appendChild(img);


    // SOCIAL LINKS

    const socialContainer = document.getElementById("social-links");

    socialContainer.innerHTML = "";

    Object.entries(member.socials).forEach(([key, url]) => {

        if (!url || !url.trim()) return;

        const config = socialConfig[key];

        if (!config) return;

        const link = document.createElement("a");

        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        link.innerHTML = `
            <span>${config.icon}</span>
            ${config.label}
            <span>↗</span>
        `;

        socialContainer.appendChild(link);

    });


    // OPEN MODAL

    modal.classList.add("active");

    document.body.style.overflow = "hidden";

}


function closeContact() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

}

document.getElementById("close-modal")
    .addEventListener("click", closeContact);

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        closeContact();
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeContact();
    }

});