'use strict';

/*
   Parcial 2 – Programación 1
   Alumna: Agustina Funes / Agustina Miranda
   VERSIÓN CON BOOTSTRAP
*/

// ==========================================
// DATOS: Array con todos los productos
// ==========================================
let aProductos = [
	{
		nombre: 'Mi nombre es Emilia del valle',
		imagen: 'imagenes/libro1.jpg',
		descripcion: 'Una inolvidable historia de amor y de guerra protagonizada por una mujer que, enfrentada a los mayores desafíos, sobrevive y se reinventa. Autora: Isabel Allende.',
		precio: 23000,
		categoria: 'Novela'
	},
	{
		nombre: 'En agosto nos vemos',
		imagen: 'imagenes/libro2.jpg',
		descripcion: 'La historia de Ana Magdalena Bach, una mujer casada que, cada mes de agosto, viaja sola a una isla caribeña para visitar la tumba de su madre. Allí, su rutina se rompe tras tener una noche con un desconocido. Autor: Gabriel García Márquez.',
		precio: 30000,
		categoria: 'Novela'
	},
	{
		nombre: 'Asesino de brujas',
		imagen: 'imagenes/libro3.jpg',
		descripcion: 'La historia explora la magia oscura, el poder femenino y un romance intenso en un mundo donde las creencias religiosas son fundamentales. Autora: Shelby Mahurin.',
		precio: 31000,
		categoria: 'Fantasía'
	},
	{
		nombre: 'El mesías de Dune',
		imagen: 'imagenes/libro4.jpg',
		descripcion: 'El libro explora temas como el libre albedrío, la religión, la política, mientras Paul se enfrenta a una conspiración en su contra que involucra a la Cofradía Espacial. Autor: Frank Herbert.',
		precio: 30000,
		categoria: 'Ciencia Ficción'
	},
	{
		nombre: 'Tierra contrafuturo',
		imagen: 'imagenes/libro5.jpg',
		descripcion: 'El primer contacto extraterrestre en la selva colombiana y sus consecuencias, planteando una crítica social, política y cultural sobre el presente y futuro de Colombia. Autor: Luis Carlos Barragan.',
		precio: 35000,
		categoria: 'Ciencia Ficción'
	},
	{
		nombre: 'Antología poética',
		imagen: 'imagenes/libro6.jpg',
		descripcion: 'Compilación de poemas que desde el modernismo inicial hasta un realismo existencial de gran sensibilidad, abarca temas como el amor, la soledad, la rebeldía y la condición femenina con ternura y fuerza. Autor: Alfonsina Storni.',
		precio: 25000,
		categoria: 'Poesía'
	}
];

// Variables globales
let carrito = [];
let categoriaSeleccionada = 'todas';

// ==========================================
// 1. CREAR BOTONES DE CATEGORÍAS (BOOTSTRAP)
// ==========================================
function crearBotonesCategorias() {
	// 🔥 Crear contenedor con clases Bootstrap
	let divBotones = document.createElement('div');
	divBotones.id = 'botones-categorias';
	divBotones.className = 'btn-group mb-4 d-flex flex-wrap gap-2';
	divBotones.setAttribute('role', 'group');
	
	let categorias = ['Todas', 'Novela', 'Fantasía', 'Ciencia Ficción', 'Poesía'];
	
	for (let i = 0; i < categorias.length; i++) {
		// 🔥 Botón con clases Bootstrap
		let boton = document.createElement('button');
		boton.textContent = categorias[i];
		boton.className = 'btn btn-outline-primary';  // ← Bootstrap
		boton.type = 'button';
		
		let categ = categorias[i];
		boton.addEventListener('click', function() {
			if (categ === 'Todas') {
				filtrarPorCategoria('todas');
			} else {
				filtrarPorCategoria(categ);
			}
		});
		
		divBotones.appendChild(boton);
	}
	
	let main = document.querySelector('main');
	let minicarrito = document.getElementById('minicarrito');
	main.insertBefore(divBotones, minicarrito.nextSibling);
}

// ==========================================
// 2. FILTRAR POR CATEGORÍA
// ==========================================
function filtrarPorCategoria(categoria) {
	categoriaSeleccionada = categoria.toLowerCase();
	generarProductos();
	marcarBotonActivo();
	mostrarBannerOferta();
}

// ==========================================
// 3. MARCAR BOTÓN ACTIVO (BOOTSTRAP)
// ==========================================
function marcarBotonActivo() {
	let botones = document.querySelectorAll('#botones-categorias button');
	
	for (let i = 0; i < botones.length; i++) {
		// 🔥 Cambiar clases Bootstrap
		botones[i].classList.remove('active');  // Bootstrap usa "active"
		botones[i].classList.add('btn-outline-primary');
		botones[i].classList.remove('btn-primary');
		
		if (botones[i].textContent.toLowerCase() === categoriaSeleccionada) {
			botones[i].classList.add('active');
			botones[i].classList.remove('btn-outline-primary');
			botones[i].classList.add('btn-primary');
		}
	}
}

// ==========================================
// 4. BANNER DE OFERTA (BOOTSTRAP TOAST)
// ==========================================
function mostrarBannerOferta() {
	let bannerViejo = document.getElementById('banner-oferta');
	if (bannerViejo) {
		bannerViejo.remove();
	}
	
	// 🔥 Crear Toast de Bootstrap
	let toast = document.createElement('div');
	toast.id = 'banner-oferta';
	toast.className = 'toast show position-fixed top-0 start-50 translate-middle-x mt-3';
	toast.style.zIndex = '9999';
	toast.setAttribute('role', 'alert');
	
	let toastHeader = document.createElement('div');
	toastHeader.className = 'toast-header bg-warning';
	
	let strong = document.createElement('strong');
	strong.className = 'me-auto';
	strong.textContent = '¡OFERTA ESPECIAL!';
	
	let btnCerrar = document.createElement('button');
	btnCerrar.type = 'button';
	btnCerrar.className = 'btn-close';
	btnCerrar.addEventListener('click', cerrarBanner);
	
	toastHeader.appendChild(strong);
	toastHeader.appendChild(btnCerrar);
	
	let toastBody = document.createElement('div');
	toastBody.className = 'toast-body';
	toastBody.textContent = '20% de descuento en todos los libros';
	
	toast.appendChild(toastHeader);
	toast.appendChild(toastBody);
	document.body.appendChild(toast);
	
	setTimeout(cerrarBanner, 10000);
}

function cerrarBanner() {
	let banner = document.getElementById('banner-oferta');
	if (banner) {
		banner.remove();
	}
}

// ==========================================
// 5. GENERAR PRODUCTOS (BOOTSTRAP CARDS)
// ==========================================
function generarProductos() {
	let contenedor = document.getElementById('productos');
	
	while (contenedor.firstChild) {
		contenedor.removeChild(contenedor.firstChild);
	}
	
	for (let i = 0; i < aProductos.length; i++) {
		let categoriaProducto = aProductos[i].categoria.toLowerCase();
		let mostrar = (categoriaSeleccionada === 'todas' || categoriaProducto === categoriaSeleccionada);
		
		if (mostrar) {
			let producto = crearElementoProducto(aProductos[i], i);
			contenedor.appendChild(producto);
		}
	}
}

// 🔥 Crear producto con Bootstrap Card
function crearElementoProducto(producto, indice) {
	// Columna Bootstrap
	let col = document.createElement('div');
	col.className = 'col';
	
	// Card Bootstrap
	let card = document.createElement('div');
	card.className = 'card h-100 shadow-sm';
	
	// Imagen
	let img = document.createElement('img');
	img.src = producto.imagen;
	img.alt = producto.nombre;
	img.className = 'card-img-top';
	img.style.height = '300px';
	img.style.objectFit = 'cover';
	
	// Card Body
	let cardBody = document.createElement('div');
	cardBody.className = 'card-body d-flex flex-column';
	
	// Título
	let titulo = document.createElement('h5');
	titulo.className = 'card-title';
	titulo.textContent = producto.nombre;
	
	// Badge de categoría
	let badge = document.createElement('span');
	badge.className = 'badge bg-secondary mb-2';
	badge.textContent = producto.categoria;
	
	// Descripción
	let descripcion = document.createElement('p');
	descripcion.className = 'card-text flex-grow-1';
	descripcion.textContent = producto.descripcion;
	
	// Precio
	let precio = document.createElement('h6');
	precio.className = 'text-primary mb-3';
	precio.textContent = '$' + producto.precio;
	
	// Botones
	let divBotones = document.createElement('div');
	divBotones.className = 'd-grid gap-2';
	
	let btnDetalle = document.createElement('button');
	btnDetalle.className = 'btn btn-outline-primary btn-sm';
	btnDetalle.innerHTML = '<i class="bi bi-eye me-1"></i>Ver detalle';
	btnDetalle.addEventListener('click', function() {
		abrirModal(indice);
	});
	
	let btnAgregar = document.createElement('button');
	btnAgregar.className = 'btn btn-primary btn-sm';
	btnAgregar.innerHTML = '<i class="bi bi-cart-plus me-1"></i>Agregar';
	btnAgregar.addEventListener('click', function() {
		agregarAlCarrito(indice);
	});
	
	divBotones.appendChild(btnDetalle);
	divBotones.appendChild(btnAgregar);
	
	cardBody.appendChild(titulo);
	cardBody.appendChild(badge);
	cardBody.appendChild(descripcion);
	cardBody.appendChild(precio);
	cardBody.appendChild(divBotones);
	
	card.appendChild(img);
	card.appendChild(cardBody);
	col.appendChild(card);
	
	return col;
}

// ==========================================
// 6. MODAL DE DETALLE (BOOTSTRAP MODAL)
// ==========================================
function abrirModal(indice) {
	let producto = aProductos[indice];
	
	// 🔥 Modal Bootstrap
	let modal = document.createElement('div');
	modal.className = 'modal fade show d-block';
	modal.style.backgroundColor = 'rgba(0,0,0,0.5)';
	modal.id = 'modalDetalle';
	
	let modalDialog = document.createElement('div');
	modalDialog.className = 'modal-dialog modal-dialog-centered modal-lg';
	
	let modalContent = document.createElement('div');
	modalContent.className = 'modal-content';
	
	// Header
	let modalHeader = document.createElement('div');
	modalHeader.className = 'modal-header';
	
	let modalTitle = document.createElement('h5');
	modalTitle.className = 'modal-title';
	modalTitle.textContent = producto.nombre;
	
	let btnCerrar = document.createElement('button');
	btnCerrar.type = 'button';
	btnCerrar.className = 'btn-close';
	btnCerrar.addEventListener('click', cerrarModalD);
	
	modalHeader.appendChild(modalTitle);
	modalHeader.appendChild(btnCerrar);
	
	// Body
	let modalBody = document.createElement('div');
	modalBody.className = 'modal-body';
	
	let row = document.createElement('div');
	row.className = 'row';
	
	let colImg = document.createElement('div');
	colImg.className = 'col-md-6';
	
	let img = document.createElement('img');
	img.src = producto.imagen;
	img.alt = producto.nombre;
	img.className = 'img-fluid rounded';
	
	colImg.appendChild(img);
	
	let colInfo = document.createElement('div');
	colInfo.className = 'col-md-6';
	
	let badge = document.createElement('span');
	badge.className = 'badge bg-secondary mb-2';
	badge.textContent = producto.categoria;
	
	let descripcion = document.createElement('p');
	descripcion.textContent = producto.descripcion;
	
	let precio = document.createElement('h4');
	precio.className = 'text-primary';
	precio.textContent = '$' + producto.precio;
	
	colInfo.appendChild(badge);
	colInfo.appendChild(descripcion);
	colInfo.appendChild(precio);
	
	row.appendChild(colImg);
	row.appendChild(colInfo);
	modalBody.appendChild(row);
	
	// Footer
	let modalFooter = document.createElement('div');
	modalFooter.className = 'modal-footer';
	
	let btnAgregar = document.createElement('button');
	btnAgregar.className = 'btn btn-primary';
	btnAgregar.innerHTML = '<i class="bi bi-cart-plus me-1"></i>Agregar al carrito';
	btnAgregar.addEventListener('click', function() {
		agregarAlCarrito(indice);
		cerrarModalD();
	});
	
	modalFooter.appendChild(btnAgregar);
	
	modalContent.appendChild(modalHeader);
	modalContent.appendChild(modalBody);
	modalContent.appendChild(modalFooter);
	modalDialog.appendChild(modalContent);
	modal.appendChild(modalDialog);
	document.body.appendChild(modal);
}

function cerrarModalD() {
	let modal = document.getElementById('modalDetalle');
	if (modal) {
		modal.remove();
	}
}

// ==========================================
// 7. CARRITO
// ==========================================
function agregarAlCarrito(indice) {
	carrito.push(aProductos[indice]);
	actualizarMiniCarrito();
	
	// 🔥 Mostrar Toast de confirmación
	mostrarToastAgregado();
}

// Toast de producto agregado
function mostrarToastAgregado() {
	let toast = document.createElement('div');
	toast.className = 'toast show position-fixed bottom-0 end-0 m-3';
	toast.style.zIndex = '9999';
	
	let toastBody = document.createElement('div');
	toastBody.className = 'toast-body bg-success text-white rounded';
	toastBody.innerHTML = '<i class="bi bi-check-circle me-2"></i>Producto agregado al carrito';
	
	toast.appendChild(toastBody);
	document.body.appendChild(toast);
	
	setTimeout(function() {
		toast.remove();
	}, 2000);
}

function actualizarMiniCarrito() {
	let cantidad = carrito.length;
	let total = 0;
	
	for (let i = 0; i < carrito.length; i++) {
		total = total + carrito[i].precio;
	}
	
	document.getElementById('cant-productos').textContent = cantidad;
	document.getElementById('total-carrito').textContent = total;
}

// ==========================================
// 8. MOSTRAR CARRITO (BOOTSTRAP MODAL)
// ==========================================
function mostrarCarrito() {
	let modal = document.createElement('div');
	modal.className = 'modal fade show d-block';
	modal.style.backgroundColor = 'rgba(0,0,0,0.5)';
	modal.id = 'modalCarrito';
	
	let modalDialog = document.createElement('div');
	modalDialog.className = 'modal-dialog modal-dialog-centered modal-dialog-scrollable modal-xl';
	
	let modalContent = document.createElement('div');
	modalContent.className = 'modal-content';
	
	// Header
	let modalHeader = document.createElement('div');
	modalHeader.className = 'modal-header';
	
	let modalTitle = document.createElement('h5');
	modalTitle.className = 'modal-title';
	modalTitle.innerHTML = '<i class="bi bi-cart3 me-2"></i>Mi Carrito';
	
	let btnCerrar = document.createElement('button');
	btnCerrar.type = 'button';
	btnCerrar.className = 'btn-close';
	btnCerrar.addEventListener('click', cerrarCarrito);
	
	modalHeader.appendChild(modalTitle);
	modalHeader.appendChild(btnCerrar);
	
	// Body
	let modalBody = document.createElement('div');
	modalBody.className = 'modal-body';
	
	if (carrito.length === 0) {
		let alert = document.createElement('div');
		alert.className = 'alert alert-info';
		alert.innerHTML = '<i class="bi bi-info-circle me-2"></i>El carrito está vacío';
		modalBody.appendChild(alert);
	} else {
		let productosContados = contarProductos();
		
		// Lista de productos
		let listGroup = document.createElement('div');
		listGroup.className = 'list-group mb-3';
		
		for (let i = 0; i < productosContados.length; i++) {
			let prod = productosContados[i];
			let elemento = crearElementoCarrito(prod);
			listGroup.appendChild(elemento);
		}
		
		modalBody.appendChild(listGroup);
		
		// Total
		let total = calcularTotal();
		let divTotal = document.createElement('div');
		divTotal.className = 'alert alert-success d-flex justify-content-between align-items-center';
		divTotal.innerHTML = `<strong>Total:</strong> <h4 class="mb-0">$${total}</h4>`;
		modalBody.appendChild(divTotal);
	}
	
	// Footer
	let modalFooter = document.createElement('div');
	modalFooter.className = 'modal-footer';
	
	if (carrito.length > 0) {
		let btnVaciar = document.createElement('button');
		btnVaciar.className = 'btn btn-outline-danger';
		btnVaciar.innerHTML = '<i class="bi bi-trash me-1"></i>Vaciar Carrito';
		btnVaciar.addEventListener('click', vaciarCarrito);
		
		let btnFinalizar = document.createElement('button');
		btnFinalizar.className = 'btn btn-success';
		btnFinalizar.innerHTML = '<i class="bi bi-check-circle me-1"></i>Finalizar Compra';
		btnFinalizar.addEventListener('click', irAlCheckout);
		
		modalFooter.appendChild(btnVaciar);
		modalFooter.appendChild(btnFinalizar);
	}
	
	modalContent.appendChild(modalHeader);
	modalContent.appendChild(modalBody);
	modalContent.appendChild(modalFooter);
	modalDialog.appendChild(modalContent);
	modal.appendChild(modalDialog);
	document.body.appendChild(modal);
}

function contarProductos() {
	let contados = [];
	
	for (let i = 0; i < carrito.length; i++) {
		let productoExistente = contados.find(function(p) {
			return p.nombre === carrito[i].nombre;
		});
		
		if (productoExistente) {
			productoExistente.cantidad++;
		} else {
			contados.push({
				nombre: carrito[i].nombre,
				imagen: carrito[i].imagen,
				precio: carrito[i].precio,
				cantidad: 1
			});
		}
	}
	
	return contados;
}

// Elemento del carrito con Bootstrap
function crearElementoCarrito(producto) {
	let item = document.createElement('div');
	item.className = 'list-group-item';
	
	let row = document.createElement('div');
	row.className = 'row align-items-center';
	
	// Columna imagen
	let colImg = document.createElement('div');
	colImg.className = 'col-auto';
	
	let img = document.createElement('img');
	img.src = producto.imagen;
	img.alt = producto.nombre;
	img.style.width = '80px';
	img.style.height = '80px';
	img.style.objectFit = 'cover';
	img.className = 'rounded';
	
	colImg.appendChild(img);
	
	// Columna info
	let colInfo = document.createElement('div');
	colInfo.className = 'col';
	
	let nombre = document.createElement('h6');
	nombre.className = 'mb-1';
	nombre.textContent = producto.nombre;
	
	let cantidad = document.createElement('p');
	cantidad.className = 'text-muted mb-1';
	cantidad.innerHTML = `<i class="bi bi-box me-1"></i>Cantidad: ${producto.cantidad}`;
	
	let subtotal = producto.precio * producto.cantidad;
	let precio = document.createElement('p');
	precio.className = 'mb-0 fw-bold text-primary';
	precio.textContent = `Subtotal: $${subtotal}`;
	
	colInfo.appendChild(nombre);
	colInfo.appendChild(cantidad);
	colInfo.appendChild(precio);
	
	// Columna botón
	let colBtn = document.createElement('div');
	colBtn.className = 'col-auto';
	
	let btnEliminar = document.createElement('button');
	btnEliminar.className = 'btn btn-outline-danger btn-sm';
	btnEliminar.innerHTML = '<i class="bi bi-trash"></i>';
	btnEliminar.addEventListener('click', function() {
		eliminarProducto(producto.nombre);
	});
	
	colBtn.appendChild(btnEliminar);
	
	row.appendChild(colImg);
	row.appendChild(colInfo);
	row.appendChild(colBtn);
	item.appendChild(row);
	
	return item;
}

function calcularTotal() {
	let total = 0;
	for (let i = 0; i < carrito.length; i++) {
		total = total + carrito[i].precio;
	}
	return total;
}

function cerrarCarrito() {
	let modal = document.getElementById('modalCarrito');
	if (modal) {
		modal.remove();
	}
}

function eliminarProducto(nombreProducto) {
	for (let i = 0; i < carrito.length; i++) {
		if (carrito[i].nombre === nombreProducto) {
			carrito.splice(i, 1);
			break;
		}
	}
	
	actualizarMiniCarrito();
	cerrarCarrito();
	mostrarCarrito();
}

function vaciarCarrito() {
	carrito = [];
	actualizarMiniCarrito();
	cerrarCarrito();
	mostrarCarrito();
}

// ==========================================
// 9. CHECKOUT
// ==========================================
function irAlCheckout() {
	cerrarCarrito();
	
	let seccion = document.querySelector('section');
	seccion.style.display = 'block';
	seccion.scrollIntoView({ behavior: 'smooth' });
}

// ==========================================
// 10. VALIDACIÓN DEL FORMULARIO
// ==========================================
let form = document.getElementById('form-datos');

form.addEventListener('submit', function(evento) {
	evento.preventDefault();
	
	if (carrito.length === 0) {
		mostrarErrorFormulario('No podés finalizar la compra con el carrito vacío');
		return;
	}
	
	let camposValidos = validarCampos();
	
	if (!camposValidos) {
		mostrarErrorFormulario('Por favor completá todos los campos obligatorios');
		return;
	}
	
	mostrarConfirmacionCompra();
});

function validarCampos() {
	let campos = [
		document.getElementById('nombre'),
		document.getElementById('apellido'),
		document.getElementById('email'),
		document.getElementById('tel'),
		document.getElementById('direccion'),
		document.getElementById('fecha'),
		document.getElementById('pago')
	];
	
	let todosValidos = true;
	
	for (let i = 0; i < campos.length; i++) {
		// 🔥 Bootstrap usa is-invalid
		if (campos[i].value === '') {
			campos[i].classList.add('is-invalid');
			todosValidos = false;
		} else {
			campos[i].classList.remove('is-invalid');
			campos[i].classList.add('is-valid');
		}
	}
	
	let pago = document.getElementById('pago');
	let cuotas = document.getElementById('cuotas');
	
	if (pago.value === 'tarjeta' && cuotas.value === '') {
		cuotas.classList.add('is-invalid');
		todosValidos = false;
	} else {
		cuotas.classList.remove('is-invalid');
	}
	
	return todosValidos;
}

function mostrarErrorFormulario(mensaje) {
	let mensajeViejo = document.getElementById('mensaje-error-form');
	if (mensajeViejo) {
		mensajeViejo.remove();
	}
	
	// 🔥 Alert Bootstrap
	let alert = document.createElement('div');
	alert.id = 'mensaje-error-form';
	alert.className = 'alert alert-danger alert-dismissible fade show mt-3';
	alert.innerHTML = `<i class="bi bi-exclamation-triangle me-2"></i>${mensaje}`;
	
	let botonSubmit = form.querySelector('button[type="submit"]');
	form.insertBefore(alert, botonSubmit);
}

function mostrarConfirmacionCompra() {
	// 🔥 Modal Bootstrap de confirmación
	let modal = document.createElement('div');
	modal.className = 'modal fade show d-block';
	modal.style.backgroundColor = 'rgba(0,0,0,0.5)';
	modal.id = 'modalConfirmacion';
	
	let modalDialog = document.createElement('div');
	modalDialog.className = 'modal-dialog modal-dialog-centered';
	
	let modalContent = document.createElement('div');
	modalContent.className = 'modal-content text-center';
	
	let modalBody = document.createElement('div');
	modalBody.className = 'modal-body p-5';
	
	let icono = document.createElement('div');
	icono.className = 'text-success mb-3';
	icono.innerHTML = '<i class="bi bi-check-circle" style="font-size: 4rem;"></i>';
	
	let titulo = document.createElement('h3');
	titulo.textContent = '¡Compra finalizada con éxito!';
	
	let texto = document.createElement('p');
	texto.className = 'text-muted';
	texto.textContent = 'Recibirás un email con los detalles de tu compra';
	
	let btnAceptar = document.createElement('button');
	btnAceptar.className = 'btn btn-success mt-3';
	btnAceptar.textContent = 'Aceptar';
	btnAceptar.addEventListener('click', function() {
		modal.remove();
	});
	
	modalBody.appendChild(icono);
	modalBody.appendChild(titulo);
	modalBody.appendChild(texto);
	modalBody.appendChild(btnAceptar);
	modalContent.appendChild(modalBody);
	modalDialog.appendChild(modalContent);
	modal.appendChild(modalDialog);
	document.body.appendChild(modal);
	
	// Resetear
	carrito = [];
	actualizarMiniCarrito();
	form.reset();
	
	let seccion = document.querySelector('section');
	seccion.style.display = 'none';
	
	// Quitar clases de validación
	let campos = form.querySelectorAll('.is-invalid, .is-valid');
	campos.forEach(function(campo) {
		campo.classList.remove('is-invalid', 'is-valid');
	});
	
	let mensajeError = document.getElementById('mensaje-error-form');
	if (mensajeError) {
		mensajeError.remove();
	}
}

// ==========================================
// 11. MOSTRAR/OCULTAR CUOTAS
// ==========================================
let pagoInput = document.getElementById('pago');

pagoInput.addEventListener('change', function() {
	let campoCuotas = document.getElementById('campo-cuotas');
	let selectCuotas = document.getElementById('cuotas');
	
	if (pagoInput.value === 'tarjeta') {
		campoCuotas.style.display = 'block';
		selectCuotas.required = true;
	} else {
		campoCuotas.style.display = 'none';
		selectCuotas.required = false;
	}
});

// ==========================================
// 12. BOTÓN CANCELAR COMPRA
// ==========================================
let btnCancelar = document.getElementById('btn-cancelar-compra');

btnCancelar.addEventListener('click', function() {
	let seccion = document.querySelector('section');
	seccion.style.display = 'none';
	
	form.reset();
	
	// Quitar clases de validación Bootstrap
	let campos = form.querySelectorAll('.is-invalid, .is-valid');
	campos.forEach(function(campo) {
		campo.classList.remove('is-invalid', 'is-valid');
	});
	
	let campoCuotas = document.getElementById('campo-cuotas');
	campoCuotas.style.display = 'none';
	
	let mensajeError = document.getElementById('mensaje-error-form');
	if (mensajeError) {
		mensajeError.remove();
	}
	
	let main = document.querySelector('main');
	main.scrollIntoView({ behavior: 'smooth' });
});

// ==========================================
// 13. EVENTO VER CARRITO
// ==========================================
let btnVerCarrito = document.querySelector('#minicarrito button');
btnVerCarrito.addEventListener('click', mostrarCarrito);

// ==========================================
// 14. INICIAR LA PÁGINA
// ==========================================
crearBotonesCategorias();
generarProductos();
actualizarMiniCarrito();
