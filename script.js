(function(d) {
  var config = {
      kitId: 'dqj6cih',
      scriptTimeout: 3000,
      async: true
    },
    h=d.documentElement,t=setTimeout(function(){h.className=h.className.replace(/\bwf-loading\b/g,"")+" wf-inactive";},config.scriptTimeout),tk=d.createElement("script"),f=false,s=d.getElementsByTagName("script")[0],a;h.className+=" wf-loading";tk.src='https://use.typekit.net/'+config.kitId+'.js';tk.async=true;tk.onload=tk.onreadystatechange=function(){a=this.readyState;if(f||a&&a!="complete"&&a!="loaded")return;f=true;clearTimeout(t);try{Typekit.load(config)}catch(e){}};s.parentNode.insertBefore(tk,s)
})(document);

const projects = {
  redbull: {
    subtitle: "Event / Booking 2024",
    role: "3-Day Tooth Gem Activation & Dancer Styling",
    client: "Red Bull",
    location: "Zurich (Schiffbau)",
    description: "Partnered with Red Bull to run a dedicated tooth gem activation at Terrazzza Horse Park Festival. Provided fast, high-volume tooth gem applications and custom sparkling accents for festival-goers and VIP guests, seamlessly integrated into Red Bull's brand presence at the electronic music festival.",
    images: [
      "images/projects/collabs/test-image.jpg",
      "images/projects/collabs/test-image.jpg",
      "images/projects/collabs/test-image.jpg",
      "images/projects/collabs/test-image.jpg",
      "images/projects/collabs/test-image.jpg",
      "images/projects/collabs/test-image.jpg",
      "images/projects/collabs/test-image.jpg",
      "images/projects/collabs/test-image.jpg",
    ]
  },
  bookfair: { subtitle: "Event / Booking 2XXX", subtitle: "Event / Booking 2XXX", role: "Role", client: "Client", location: "Ostend", description: "Text", images: [] },
  tenz:       { subtitle: "Event / Booking 2XXX", role: "Role", client: "Client", location: "Location", description: "Text", images: [] },

  // COLLABS
  deuxfilles: { subtitle: "Collab / Booking 2XXX", role: "Role", client: "Client", location: "Location", description: "Text", images: [] },
  shoot:      { subtitle: "Collab / Booking 2XXX", role: "Role", client: "Client", location: "Location", description: "Text", images: [] },
  purble:     { subtitle: "Collab / Booking 2XXX", role: "Role", client: "Client", location: "Location", description: "Text", images: [] }
};

const buttons = document.querySelectorAll(".project-list .btn");
const imageSlots = document.querySelectorAll("#image-gallery .project-image");
const subtitle = document.createElement("span");
subtitle.className = "project-subtitle";

function showProject(button) {
  const project = projects[button.dataset.project];

  buttons.forEach(btn => btn.classList.toggle("active", btn === button));

  subtitle.textContent = project.subtitle || "";
  button.appendChild(subtitle);

  imageSlots.forEach((slot, i) => {
    const img = slot.querySelector("img");
    const src = project.images[i];

    if (src) {
      img.src = src;
      img.alt = `${button.textContent} photo ${i + 1}`;
      img.style.visibility = "visible";
    } else {
      img.alt = "";
      img.style.visibility = "hidden"; 
    }
  });

  document.querySelector("#role").textContent = project.role;
  document.querySelector("#client").textContent = project.client;
  document.querySelector("#location").textContent = project.location;
  document.querySelector("#image-gallery .description").textContent = project.description;
}

buttons.forEach(button => {
  button.addEventListener("click", () => showProject(button));
});


if (buttons.length > 0) {
  const randomIndex = Math.floor(Math.random() * buttons.length);
  showProject(buttons[randomIndex]);
}

const lightbox = document.querySelector("#lightbox");

if (lightbox) {
  const lightboxImg = document.querySelector("#lightbox-img");
  const closeButton = document.querySelector("#lightbox-close");

  imageSlots.forEach(slot => {
    const img = slot.querySelector("img");

    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.showModal();
    });
  });

  closeButton.addEventListener("click", () => lightbox.close());

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) lightbox.close();
  });
}

document.querySelectorAll(".button").forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.parentElement.querySelector(".querry");
    const isOpen = getComputedStyle(answer).display !== "none";

    answer.style.display = isOpen ? "none" : "block";
  });
});

const copyMail = document.querySelector("#copymail");

if (copyMail) {
  const originalText = copyMail.textContent;

  copyMail.addEventListener("click", async event => {
    event.preventDefault(); 

    try {
      await navigator.clipboard.writeText("thecleancandyclub@gmail.com");
      copyMail.textContent = "(copied!)";
    } catch (error) {
      copyMail.textContent = "(copy failed)";
    }

    setTimeout(() => {
      copyMail.textContent = originalText;
    }, 2000);
  });
}