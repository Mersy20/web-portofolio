const dataUser = [
    {
        username : "rina",
        password : "rina123",
        nama : "Rina Putri",
        role : "admin",
    },
    {
        username : "budi",
        password : "budi123",
        nama : "Budi Santoso",
        role : "member",
    },
    {
        username : "sari",
        password : "sari123",
        nama : "Sari Dewi",
        role : "tamu",
    }
]

//MENGAMBIL DOM
const formLogin = document.getElementById("formlogin");
const pesan = document.getElementById("pesan");

//MEMBUAT EVENT SUBMIT
formLogin.addEventListener("submit", function (event) {
    event.preventDefault();

    //MENGAMBIL INPUTAN USER
    const inputusername = document.getElementById("username").value;
    const inputpassword = document.getElementById("password").value;

    //CEK DATA USER LOGIN (MENGGUNAKAN METODE FIND)
    const cekUser = dataUser.find(function (user) {
        return user.username === inputusername && user.password === inputpassword;
    });

    if (cekUser) {
        pesan.textContent = `Berhasil Login Halo ${cekUser.nama}`;
        if (cekUser.role === "admin") {
            window.location.href = "admin.html";
        } else if (cekUser.role === "member") {
            window.location.href = "member.html";
        } else if (cekUser.role === "tamu") {
            window.location.href = "tamu.html";
        }
    } else {
        pesan.textContent = "Username atau Password Salah";
    }
})