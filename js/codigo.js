
var peticionHttp; 

function inicializar_XHR() {
    if (window.XMLHttpRequest) {
        peticionHttp = new XMLHttpRequest();
    } else {
        peticionHttp = new ActiveXObject("Microsoft.XMLHTTP");
    }
}

function realizarRequest(url, metodo, funcionA) {
    peticionHttp.onreadystatechange = funcionA;
    peticionHttp.open(metodo, url, true);
    peticionHttp.send();
}


// LOGIN
function funcionActuadora() {
    
    if (peticionHttp.readyState == 4) {
        if (peticionHttp.status == 200) {
            const users = JSON.parse(peticionHttp.responseText);
            const email = document.getElementById("user").value;
            const password = document.getElementById("password").value;

            const user = users.find(user => user.email === email);
            if (user && user.address.geo.lat === password) {
                console.log("Inicio de sesión exitoso");
                document.querySelector(".login").style.display = "none";
                document.querySelector(".formCalcularPorNombre").style.display = "block";
            } else {
               console.log("Email o contraseña incorrectos");
            }
        } else {
            console.error("Ocurrió un error http " + peticionHttp.status);
        }
    }
}


function validarUsuario() {
    inicializar_XHR();
    realizarRequest("https://jsonplaceholder.typicode.com/users", "GET", funcionActuadora);
}



// GENERO
function mostrarGenero(){

    if (peticionHttp.readyState === 4) {  
        if (peticionHttp.status === 200) { 
        
            const data = JSON.parse(peticionHttp.responseText);
            const generoDiv = document.getElementById("resultadoGenero");
            
            generoDiv.innerHTML = 
               `<h3>Resultados del género</h3>
                <p><strong>Nombre:</strong> ${data.name}</p>
                <p><strong>Género:</strong> ${data.gender ? data.gender : "No determinado"}</p>
                <p><strong>Probabilidad:</strong> ${data.probability ? (data.probability * 100).toFixed(2) + "%" : "No disponible"}</p>`;
            
            generoDiv.style.display = "block"; 

        } else {
            console.error("Error en la solicitud: " + peticionHttp.status);
            document.getElementById("resultadoGenero").innerText = "Hubo un error al procesar la solicitud del Género";
        }
    }
}

function determinarGenero() {
    const nombre = document.querySelector(".nombre_input").value;
    if (nombre.trim() === "") { 
        alert("Ingrese un nombre");
        return;
    }
    inicializar_XHR();
    realizarRequest(`https://api.genderize.io/?name=${nombre}`, "GET", mostrarGenero);
}


//  NACIONALIDAD
function mostrarNacionalidad() {


    if (peticionHttp.readyState === 4) {
        if (peticionHttp.status === 200) {
            const data = JSON.parse(peticionHttp.responseText);
            const generoDiv = document.getElementById("resultadoNacionalidad");


            generoDiv.innerHTML = 
               `<h3>Resultados de nacionalidad</h3>
                <p><strong>Nombre:</strong> ${data.name}</p>
                <ul>
                    ${data.country
                        .map(
                            country => 
                           `<li>
                                <strong>País:</strong> ${country.country_id} - 
                                <strong>Probabilidad:</strong> ${(country.probability * 100).toFixed(2)}%
                            </li>`
                        )
                        .join("")}
                </ul>`;
            generoDiv.style.display = "block";

        } else {
            console.error("Error en la solicitud: " + peticionHttp.status);
            document.getElementById("resultadoNacionalidad").innerText = "Hubo un error al procesar la solicitud de la nacionalidad";
        }
    }
}

function determinarNacionalidad() {
    const nombre = document.querySelector(".nombre_input").value;
    if (nombre.trim() === "") { 
        alert("Ingrese un nombre");
        return;
    }
    inicializar_XHR();
    realizarRequest(`https://api.nationalize.io/?name=${nombre}`, "GET", mostrarNacionalidad);
}
