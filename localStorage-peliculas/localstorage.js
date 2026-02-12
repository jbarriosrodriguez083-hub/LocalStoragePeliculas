// variables globales //
let USUARIOS = {
    admin: "admin123",
    usuario: "1234",
    demo: "demo"
};
let usuarioActual = null;
let peliculasGlobales = [];
let peliculaEnEdicion = null;

 // INICIALIZACION DE FUNCIONES //
 document.addEventListener("DOMContentLoaded", ()=>{
    inicializarApp();
    eventos();//cargar eventos
 });

 function inicializarApp(){
    // caragar usuarios registrados en localstorage
    cargarUsuariosRegistrados();


    // verificar si hay un usuario legueado
    let userLogged = localStorage.getItem("usuarioLogueado");
    if(userLogged){
        usuarioActual = JSON.parse(userLogged);
        mostrarDashboard();
        }

        //cargar dato de peiiculas de ejemplo la primera vez
        if (!localStorage.getItem("peliculas")){
         cargarDatosEjemplo();
        }
        
 }

 function cargarUsuariosRegistrados(){
   // obtener usuarios de localstorage y agregarlo a la variables usuarios
   let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados"));
      if(usuariosRegistrados){
         Object.assign(USUARIOS, usuariosRegistrados);
      }
 }
// eventos del usuario//

function eventos(){
    // boton login
    document.querySelector("#formLogin").addEventListener("submit", Login);
    // boton loggout
    document.querySelector("#btnSalir").addEventListener("click", logout);
    //boton register 
    document.querySelector("#formRegister").addEventListener("submit", register);
    //boton guardar
    document.querySelector("#btnGuardarPelicula").addEventListener("click", guardarPeliculas);


    // buscador y filtro
document.querySelector("#inputBuscar").addEventListener("input", filtrarPeliculas);
document.querySelector("#selectGenero").addEventListener("change", filtrarPeliculas);

      
}


 function Login(e){
   e.preventDefault();
   let user = document.querySelector("#inputUser").value;
   let password = document.querySelector("#inputPassword").value;

   if(USUARIOS[user] && USUARIOS[user] === password){
    usuarioActual = user;
    localStorage.setItem("usuarioLogueado", JSON.stringify(user));
    mostrarDashboard();
    document.querySelector("#formLogin").reset();
   }else{
    alert("El usuario no existe");
   }
   
 }

 function mostrarDashboard(){
    document.querySelector("#loginSection").style.display = "none";
    document.querySelector("#btnEntrar").style.display = "none";
    document.querySelector("#mainContent").style.display = "block";
    document.querySelector("#btnSalir").style.display = "block";
    document.querySelector(".userLogged").textContent = usuarioActual;

    cargarPeliculas();

 }

 function mostrarLogin(){
    document.querySelector("#loginSection").style.display = "flex";
    document.querySelector("#btnEntrar").style.display = "block";
    document.querySelector("#mainContent").style.display = "none";
    document.querySelector("#btnSalir").style.display = "none";

 }

 function logout() {
   let confirmar = confirm("¿Deseas cerrar sesion?");
   if(confirmar){
      usuarioActual = null;
      localStorage.removeItem("usuarioLogueado");
      mostrarLogin();
      document.querySelector("#formLogin").reset();
   }
 }

 function register(e){
   e.preventDefault();
   let nombre = document.querySelector("#inputNombre").value.trim();
   let email = document.querySelector("#inputEmail").value.trim();
   let usuario = document.querySelector("#inputUserReg").value.trim();
   let password = document.querySelector("#inputPasswordReg").value.trim();
   let confirmPassword = document.querySelector("#inputconfirmPassword").value.trim();

   // validaciones 
   if(nombre && email && usuario && password && confirmPassword){
      //verificar si el usuario existe
        if(USUARIOS[usuario]){
         alert("El usuario ya existe, por favor elige otro");
         return;
      }

      USUARIOS[usuario] = password; // agregar usuario a la lista
      //guardar en localstorage
      let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados")) || {};
      usuariosRegistrados[usuario] = password;
      localStorage.setItem("usuariosRegistrados", JSON.stringify(usuariosRegistrados));

      //exito
      alert("Usuario "+usuario+"registrado con exito ✅, inicia sesion");

      //limpiar formulario de registro
      document.querySelector("#formRegister").reset();
      document.querySelector("#login-tab").click();
      
   

   }else{
      alert("por favor completar todos los campos");
      return;
   }

   if(usuario.length < 4){
      alert("El ususario debe terner minimo 4 caracteres");
      return;
   }
      if(password.length < 6){
      alert("L contraseña debe terner minimo 4 caracteres");
      return;
   }
      if(password !== confirmPassword){
         alert("Las contraseñas no coinciden");
         return;
      }

    
   }

   // PELICULAS DE EJEMPLO
   function cargarDatosEjemplo(){
      let peliculasEjemplo = [
         {
            id: 1,
            titulo: "Inception",
            genero: "Ciencia Ficcion",
            director: "Critopher Nolan",
            año: 2010,
            calificacion: 8.8,
            descripcion:"Dom Cobb es un ladrón con una extraña habilidad para entrar a los sueños de la gente y robarles los secretos de sus subconscientes. Su habilidad lo ha vuelto muy popular en el mundo del espionaje corporativo, pero ha tenido un gran costo en la gente que ama.",
            imagen: "https://images4.alphacoders.com/112/1122038.jpg"
         },
         {
            id: 2,
            titulo: "Rapidos y Furiosos 8",
            genero: "Accion",
            director: "Louis Leterrier ",
            año: 2017,
            calificacion: 8.9,
            descripcion: "Dom Toretto y Letty Ortíz disfrutan de su luna de miel de La Habana, Cuba. Aunque no carente de emociones, la vida, por fin, parece darles la tranquilidad que siempre han buscado. Pero la idílica vacación es interrumpida abruptamente cuando una mujer llamada Cipher, encuentra a Dom y pretende utilizar sus habilidades para su beneficio, teniendo, en su poder, algo muy valioso para Toretto.",
            imagen: "https://is1-ssl.mzstatic.com/image/thumb/olJ0feW2ZUzLiXCwXby5Aw/1200x630.jpg",
            fecha: new Date()
         }
      ];
      // guardar en localstorage
      localStorage.setItem("peliculas", JSON.stringify(peliculasEjemplo));

   }

   //cargar peliculas de ejemplo
   function cargarPeliculas(){
      let pelicula = localStorage.getItem("peliculas");
      peliculasGlobales = pelicula ? JSON.parse(pelicula) : [];
       //mostrar en el grid las peliculas
      renderizarGrid(peliculasGlobales);
      renderizarSlider();
   }

   //===== rendelizar peliculas ===== //
   function renderizarGrid(pelis) {
      let grid = document.querySelector("#gridPeliculas");
      let sinResultados = document.querySelector("#sinResultados");

      if(pelis.length === 0){
         grid.innerHTML = "";
         sinResultados.style.display = "block";
         return;
      }

      sinResultados.style.display = "none";
      grid.innerHTML = pelis.map( p =>
         `
                <div class="col-md-6 col-lg-4 col-xl-3">
                        <div class="movie-card">
                              <img src="${p.imagen}" class="movie-image" onerror="this.src='https://as2.ftcdn.net/jpg/05/97/47/95/1000_F_597479556_7bbQ7t4Z8k3xbAloHFHVdZIizWK1PdOo.jpg"> 
                              <div class="movie-content">
                           
                                 <h5 class="movie-title">${p.titulo}</h5>
                                 <span class="movie-genero">${p.genero}</span>
                                 <div class="movie-meta"> <b>${p.año}</b> - ${p.director}</div>
                                 <div class="movie-rating"> ⭐ ${p.calificacion} /10 </div> 
                                 <div class="movie-descripcion"> ${p.descripcion} /10 </div>
                                 <div class="movie-actions">
                                    <button class="btn btn-info" onclick="verDetalles(${p.id})"> <i class="bi bi-eye"></i> Detalles</button>
                                    <button class="btn btn-warning" onclick="editarPelicula(${p.id})"> <i class="bi bi-pencil-square"></i> Editar</button>
                                    <button class="btn btn-danger" onclick="eliminarPelicula(${p.id})"> <i class="bi bi-trash"></i> Eliminar</button>
                  
                                 </div>        
                              </div>
                        </div> 
               </div>
         `
      ).join("");
   }

   // Agregar o editar pelicula
   function guardarPeliculas() {
      //obtener los datos del formulario
      let titulo = document.querySelector("#inputTitulo").value;
      let genero = document.querySelector("#inputGenero").value;
      let director = document.querySelector("#inputDirector").value;
      let año = document.querySelector("#inputAño").value;
      let calificacion = document.querySelector("#inputCalificacion").value;
      let descripcion = document.querySelector("#inputDescripcion").value;
      let imagen = document.querySelector("#inputImagen").value;

      //validar si estamo editando o agregando
      if(peliculaEnEdicion){
      //editar pelicula
      //buscar pelicula en el array de peliculas
      let index = peliculasGlobales.findIndex((p)=> p.id === peliculaEnEdicion.id);
      //si se encontro pelicula guardamos en localstorage
      if(index !== -1 ){

         peliculasGlobales[index] = {
            ...peliculasGlobales[index], // copiar informacion de pelicula
            titulo, genero, director, año, calificacion, descripcion, imagen
         }
         alert("Pelicula actualizada con exito ✅");
      }
      

      }else{
         //agregando una nueva pelicula
         //crear objeto para guardar los datos de la nueva pelicula
         let nuevaPelicula = {
            id: Date.now(),
            titulo, genero, director, año, calificacion, descripcion, imagen,
            fecha: new Date()
         }
         //agregar pelicula a lista de peliculas
         peliculasGlobales.unshift(nuevaPelicula);
         alert("pelicula agregada exitosamente ✅");
        
      }

       //agregar pelicula a localstorage
         localStorage.setItem("peliculas", JSON.stringify(peliculasGlobales));
         peliculaEnEdicion = null;//limpiar variable de edicion
         //cargar pelicula en el dashboard
         cargarPeliculas();

         //cerral o esconder modal
         bootstrap.Modal.getInstance(document.querySelector("#modalAdd")).hide();
         //borrar los datos del modal 
         document.querySelector("#formPelicula").reset();
   }


   function editarPelicula( id ){
       //encontrar la pelicula para editarla
       let pelicula = peliculasGlobales.find((p)=> p.id === id);

       //si se encontro pelicula llenamos el formulario
       if(pelicula ){
          peliculaEnEdicion = pelicula; // actualizar la variable global
          //llenar los campos del formulario
          document.querySelector("#inputTitulo").value = pelicula.titulo;
          document.querySelector("#inputGenero").value = pelicula.genero;
          document.querySelector("#inputDirector").value = pelicula.director;
          document.querySelector("#inputAño").value = pelicula.año;
          document.querySelector("#inputCalificacion").value = pelicula.calificacion;
          document.querySelector("#inputDescripcion").value = pelicula.descripcion;
          document.querySelector("#inputImagen").value = pelicula.imagen;
          //cambiar titulo del modal
          document.querySelector("#modalAddLabel").textContent = "Editar Pelicula";

          //mostrar modal
          let modal = new bootstrap.Modal(document.querySelector("#modalAdd"));
          modal.show();
       }
   }

   function eliminarPelicula( id ){
      //confirmar si desea eliminar la pelicula 
      let confirmar = confirm("¿Deseas eliminar esta pelicula?");
      if(confirmar ){
         //buscar o filtrar las peliculas que no tengan el id 
         peliculasGlobales = peliculasGlobales.filter((p)=> p.id !== id);
         //guardar las peliculas restantes en localstorage
         localStorage.setItem("peliculas", JSON.stringify(peliculasGlobales));
         //actualizar dashboard 
         cargarPeliculas();
         alert("Pelicula eliminada con exito ✅");
      }
   }

   //ver detalles de peliculas

   function verDetalles( id ) {
      //encontrar la pelicula para mostrar los detalles
       let pelicula = peliculasGlobales.find((p)=> p.id === id);

       //verificar si
       if(pelicula){
         document.querySelector("#detallesTitulo").textContent = pelicula.titulo;
         document.querySelector("#detallesGenero").textContent = pelicula.genero;
         document.querySelector("#detallesDirector").textContent = pelicula.director;
         document.querySelector("#detallesAno").textContent = pelicula.año;
         document.querySelector("#detallesCalificacion").textContent = pelicula.calificacion;
         document.querySelector("#detallesDescripcion").textContent = pelicula.descripcion;
         document.querySelector("#detallesImagen").src = pelicula.imagen;

          //mostrar modal
          let modal = new bootstrap.Modal(document.querySelector("#modalDetalles"));
          modal.show();
       }
   }

   //funcion para renderizae el slider
   function renderizarSlider() {
      let carrusel = document.querySelector("#sliderPeliculas");
      carrusel.innerHTML = "";
      //mostrar peliculas recientes 
      let recientes = peliculasGlobales.slice(0, 5);
      recientes.forEach((p)=>{
          let card = document.createElement("div");
          card.className = "slider-movie-card";
          card.innerHTML = `
                <img src="${p.imagen}" onerror="this.src='https://as2.ftcdn.net/jpg/05/97/47/95/1000_F_597479556_7bbQ7t4Z8k3xbAloHFHVdZIizWK1PdOo.jpg">
                <div class="slider-movie-info">
                    <h6>${p.titulo}</h6>
                    <small class="text-muted">${p.año}</small>
                </div>
          `;
          card.addEventListener("click", ()=>verDetalles(p.id) );
          carrusel.appendChild(card);
      })
   }

   //movimiento de scroll
   function scrollSlider(direccion){
      let slider = document.querySelector("#carruselMovies");
      let scroll = 200;
      slider.scrollBy({
         left:direccion * scroll,
         behavior: "smooth"
      })
   }

 

   function filtrarPeliculas() {
   let texto = document.querySelector("#inputBuscar").value.toLowerCase();
   let genero = document.querySelector("#selectGenero").value;

   let peliculasFiltradas = peliculasGlobales.filter(p => {
      let coincideTexto =
         p.titulo.toLowerCase().includes(texto) ||
         p.director.toLowerCase().includes(texto);

      let coincideGenero =
         genero === "" || p.genero === genero;

      return coincideTexto && coincideGenero;
   });

   renderizarGrid(peliculasFiltradas);
}
