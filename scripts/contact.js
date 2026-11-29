const contact = document.querySelector('.contact-media');

const contactList = [{
    id: 1,
    icon: "ph ph-phone-call",
    name: "Phone",
    value: "+91 8815382072",
    href: "tel: +918815382072",
}, {
    id: 2,
    icon: "ph ph-envelope",
    name: "E-mail",
    value: "vinaysoni9174@gmail.com",
    href: "mailto:vinaysoni9174@gmail.com",

}, {
    id: 3,
    icon: "ph ph-map-pin-area",
    name: "Country",
    value: "India",
    href: "#",
},]

const contactcontent = contactList.map((ele) => {
    return `
    <div class="media" key=${ele?.id}>
                        <span>
                            <i class="${ele?.icon}"></i>
                        </span>
                        <div class="contact-value">
                            <p>${ele?.name}</p>
                            <a href=${ele?.href}>${ele?.value}</a>
                        </div>
                    </div>`
}).join(" ");

if (contact) contact.innerHTML = contactcontent;

// send message

const sendMessage = document.querySelector("#send-msg");

const originaltext = sendMessage.innerHTML;

const originalStyle = {
    backgroundcolor: sendMessage.style.backgroundcolor,
    color: sendMessage.style.color,
    border: sendMessage.style.border,
    boxshadow: sendMessage.style.boxshadow,
}

document.getElementById("contact-form").addEventListener('submit', (e) => {
    e.preventDefault();

    sendMessage.innerHTML = 'sending...';
    sendMessage.style.backgroundcolor = 'gray';
    sendMessage.style.color = "white";
    sendMessage.style.border = "none";
    sendMessage.style.boxshadow = "none";

    sendMessage.disabled = true;
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    if (!name || !email || !phone || !message) {
        sendMessage.innerHTML = originaltext;
        Object.assign(sendMessage.style, originalStyle);
 sendMessage.disabled = false;
        return Toastify({
            text: "All feild are mendatory",
            duration: 3000,
            gravity: "top",
            position: "center",
            close: true,
            stopOnFocus: true,
            style: {
                background: "rgb(206,16,16)",
            },
        }).showToast();
    }
    emailjs.send("service_tj5lbee", "template_91z8gta", {
        name, email, phone, message

    }).then(() => {
        Toastify({
            text: "message sent !",
            duration: 3000,
            gravity: "top",
            position: "center",
            close: true,
            stopOnFocus: true,
            style: {
                background: "#10ce39",
            },
        }).showToast();
        setTimeout(() => {
            sendMessage.innerHTML = originaltext;
            Object.assign(sendMessage.style, originalStyle);
            sendMessage.disabled = false;
        }, 2000)
    }, (error) => {
        Toastify({
            text: "message feild !",
            duration: 3000,
            gravity: "top",
            position: "center",
            close: true,
            stopOnFocus: true,
            style: {
                background: "#ce4910",
            },
        }).showToast();

        setTimeout(() => {
            sendMessage.innerHTML = originaltext;
            Object.assign(sendMessage.style, originalStyle);
            sendMessage.disabled = false;
        }, 2000)
        console.log('FAILED...', error);
    });

})


