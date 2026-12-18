/* ---------------------------------------------------- Menú FAB Móvil ------------------------------------------------ */

function setupMobileFab() {
    const fabContainer = document.querySelector('.fab-menu-container');
    const mainFabToggle = document.getElementById('mainFabToggle');
    const mobileSpotifyBtn = document.getElementById('mobileSpotifyBtn');

    if (!fabContainer || !mainFabToggle) return;

    // Abrir/Cerrar menú al tocar el botón principal (+)
    mainFabToggle.addEventListener('click', (e) => {
        e.stopPropagation(); // Evita que se cierre instantáneamente por el evento del document
        fabContainer.classList.toggle('open');
    });

    // Acción para la píldora de Spotify
    if (mobileSpotifyBtn) {
        mobileSpotifyBtn.addEventListener('click', () => {
            window.open('https://open.spotify.com/playlist/7BYeqYLgLrG8iWPNu2L4PN', '_blank');
            fabContainer.classList.remove('open'); // Cierra el menú tras hacer clic
        });
    }

    // Cerrar menú al hacer clic en la píldora del tema (mejora la UX)
    const themePill = fabContainer.querySelector('.theme-toggle-trigger');
    if (themePill) {
        themePill.addEventListener('click', () => {
            // Un breve retraso para permitir que la animación del sol/luna se note antes de cerrarse
            setTimeout(() => {
                fabContainer.classList.remove('open');
            }, 300);
        });
    }

    // Cerrar menú si el usuario toca cualquier otra parte de la pantalla
    document.addEventListener('click', (e) => {
        if (!fabContainer.contains(e.target) && fabContainer.classList.contains('open')) {
            fabContainer.classList.remove('open');
        }
    });
}

// Inicializar cuando el DOM cargue
document.addEventListener('DOMContentLoaded', () => {
    setupMobileFab();
});


/* ------------------------------------------------------------- Efecto Menú ------------------------------------------- */
const links = document.querySelectorAll(".nav__link");
const indicator = document.querySelector(".nav__indicator");

function moveIndicator(element) {
    const itemRect = element.getBoundingClientRect();
    const listRect = element.parentElement.parentElement.getBoundingClientRect();
    const leftPosition = itemRect.left - listRect.left;
    
    indicator.style.width = `${itemRect.width + 20}px`;
    indicator.style.left = `${leftPosition - 10}px`;
}

links.forEach((link) => {
    link.addEventListener("click", (e) => {
        const currentItem = link.parentElement; // El li correspondiente
        const allItems = document.querySelectorAll(".nav__item");
        let foundCurrent = false;

        // 1. Gestión de clases activas y movimiento de burbuja
        links.forEach(l => l.classList.remove("active-link"));
        link.classList.add("active-link");
        moveIndicator(link);

        // 2. Lógica de "Empuje" para los hermanos
        allItems.forEach((item) => {
            // Limpiamos animaciones previas para poder repetir el efecto
            item.classList.remove("push-left", "push-right");
            
            if (item === currentItem) {
                foundCurrent = true; // Encontramos el pulsado
                return;
            }

            // Forzamos un reflow para que la animación se reinicie si se pulsa rápido
            void item.offsetWidth; 

            if (!foundCurrent) {
                // Los que están antes del pulsado se empujan a la izquierda
                item.classList.add("push-left");
            } else {
                // Los que están después se empujan a la derecha
                item.classList.add("push-right");
            }
        });

        // Opcional: Limpiar las clases después de que termine la animación (0.5s)
        setTimeout(() => {
            allItems.forEach(item => item.classList.remove("push-left", "push-right"));
        }, 500);
    });
});

// Inicialización
window.addEventListener('DOMContentLoaded', () => {
    const activeLink = document.querySelector('.active-link') || links[0];
    if(activeLink) {
        activeLink.classList.add("active-link");
        moveIndicator(activeLink);
    }
});

document.addEventListener('DOMContentLoaded', () => {
  const floatingButton = document.getElementById('floatingButton1');
  const url = 'https://open.spotify.com/playlist/7BYeqYLgLrG8iWPNu2L4PN'; 

  floatingButton.addEventListener('click', () => {
      window.open(url, '_blank'); // Abre la URL en una nueva pestaña
  });
});
/* ------------------------------------------------------ Background ------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav__link');
    const body = document.body;

    // Establecer capítulo 1 por defecto al cargar
    body.classList.add('cap-1');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Obtenemos el ID de la sección (ej: #Capitulo01)
            const targetId = this.getAttribute('href');

            if (targetId === '#Capitulo01') {
                body.classList.remove('cap-2');
                body.classList.add('cap-1');
            } 
            else if (targetId === '#Capitulo02') {
                body.classList.remove('cap-1');
                body.classList.add('cap-2');
            }
        });
    });
});
/* ----------------------------------------------- Capitulo 02 ------------------------------------------------------- */
const galleryImages = [
    { url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjzZ71dfP4MWh3pHmFHHr7zT9u_IK6CYjHTsRttYq21Vm019e8AjZ_wJ-ZK1NNsaExTvIaQ0IxiPtFT86KIfHIqR2l5QAmWT90sXmjOerHXa_UR_a0ffVJnlmBO4RJnaDwHxIsFnJz2fK1dsui5eAj-2tdys2Y3SRse9gB0OZV3r8VGduRAoKkiz1UGbn8/w437-h583/1785467727117~2.jpg', text: 'Reinventarse' },
    { url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEia2C8eyPRdHNxmUZ4Zg04Gz7NwebWlRIDWRo4yVBdFzLnVNbzmeRQY2ynqxnXJ6qkmQKXUJFHouoy8onSDrvJIUr9Oc1jHHNQW-qHZqDyawLaLSYGl3ev1v7rfZrKThGiX_kqwvMrxGoqEnTNFpsy1pwCaTf97MuO3o8WwdIctUjTbSfr7-uexEqa0Rt8/s1724/Picsart_26-03-15_17-23-29-953.jpg', text: 'Tus ojos' },
    { url: 'http://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhVSUgBge2DzZ5HKvMFU5wVmAng8kFKYX-3lA5UWDQRatu0q2JBIztswdQc0K6SZDJe3klHkVjDVzdgm1I-CEBQKlIlQ5miafl566wpKym6EcQxXbxBqZk83DM77gOliLpwMyzk14s6QaKjDQ5WvjcG7coatp6kOzyunV7g5FxXiEK6YXZmz9FXHl8wYbI/s2002/Pintura_03.png', text: 'Te he visto en frente, sonriente.' },
    { url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjEEDA2PxA3uOHehTS8vMnRqrnuMptqiZo_SE2MKllQSjWfjviQ7RTwh3y6z2mUwKJId4BK_92vXLBtaRL7JAi8yEgFSiD6D2T3yVGLQToOqfyJ3BvRRsXIp2chSvhYAJgC4fs2FKabX8QThM1zgECXd-3MGHansQs3cCtHT8ayFqUkO6vYHEzcJfptfx4/s4032/PXL_20230325_010854250.jpg', text: 'Sentí cariño fie' },
    { url: 'https://blogger.googleusercontent.com/img/a/AVvXsEikvYxZXBDIpLRQCh9JxNzBXTAFz-nSBPzoA8KEV5svfbigfJ3QGceQ3aT0xAvkPZjdFFcPQqvzR4eNtGUCAQVCDJop4Ve0KolnyMZ9HK6ro40nlWbkEdZ1qQNqETSrOZdudfjz4KXXIgi-rpiCvIN_Vr_UzuutRFjgHV60llp6YhVc9EYxry8KncRPXps', text: 'Te vi a los ojos bie' },
    { url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiratYj5gPTFyNAN8QcL8eET_MO999fHvr23bILi2H8GH1Dfm64R8KX5budwPjqt1J8pFbBv8fbq5eoWND1DKh_RdjgtBJHyGhETPdP8e86znH_ZaXkJvYoRZERdHjPri06w3_o37bxPMOhDmFqMAB0zSQQoDojSRggIlrXgGwKOYkG6MpR-QMStLURgDA/s1177/Screenshot_20260328-213720.png', text: 'Te siento al canta' },
    { url: 'https://blogger.googleusercontent.com/img/a/AVvXsEh0Egl-mCd9f09wfOcnbosurjHMgvL3wyY-6CQmVQn3JYYT0aOGpQxc4JBrNskDpx2hIb1TxkWgjAcr81N2NKQDwE0vJeCLtbK48w6DmBjB8Pj45QwfvThuIJYkz5Xr2zPt6ZcG96qpNZSNew9pxM6ZjdX8Z6DjJX_OO16fgN6uVUtupP1XkJu-Hu4bchw', text: 'De lo que siento ayer y hoy' }
];

function loadGallery() {
    const gridContainer = document.getElementById('asymmetric-grid');
    gridContainer.innerHTML = '';

    galleryImages.forEach((item, index) => {
        const container = document.createElement('div');
        container.classList.add('gallery-item');

        const img = document.createElement('img');
        img.src = item.url;
        img.alt = item.text;

        const overlay = document.createElement('div');
        overlay.classList.add('item-overlay');
        overlay.innerHTML = `<span>${item.text}</span>`;

        
        container.addEventListener('click', () => {
            openFullScreenGallery(index);
        });

        container.appendChild(img);
        container.appendChild(overlay);
        gridContainer.appendChild(container);
    });
}

document.addEventListener('DOMContentLoaded', loadGallery);
/* ------------------------------------------------------ Full Screen Galeria ----------------------------------------------------- */

let currentGalleryIndex = 0;
let isAnimatingFS = false;

// Elementos del DOM
const fsModal = document.getElementById('full-screen');
const imgCurrent = document.getElementById('fs-img-current');
const imgNext = document.getElementById('fs-img-next');
const fsText = document.getElementById('fs-text');
const fsSlider = document.getElementById('fs-slider');
const fsIndicator = document.getElementById('fs-indicator');
const fsCounter = document.getElementById('fs-counter');
const fsBgBlur = document.getElementById('fs-bg-blur');

// Abrir Modal
function openFullScreenGallery(index) {
    currentGalleryIndex = index;
    
    // Carga inicial
    imgCurrent.src = galleryImages[currentGalleryIndex].url;
    fsBgBlur.src = galleryImages[currentGalleryIndex].url;
    fsText.innerText = galleryImages[currentGalleryIndex].text;
    
    updateFSIndicator();
    fsModal.classList.add('active');
}

// Cerrar Modal
document.getElementById('close-full-screen').addEventListener('click', () => {
    fsModal.classList.remove('active');
    fsSlider.style.transition = 'none';
    fsSlider.style.transform = 'translateX(0)';
});

// Función de Animación de Desplazamiento (Slider)
function slideGallery(direction) {
    if (isAnimatingFS) return;
    isAnimatingFS = true;

    // Calcular el siguiente índice (bucle infinito)
    let nextIndex = currentGalleryIndex + direction;
    if (nextIndex < 0) nextIndex = galleryImages.length - 1;
    if (nextIndex >= galleryImages.length) nextIndex = 0;

    // Preparar la imagen entrante
    imgNext.src = galleryImages[nextIndex].url;
    fsBgBlur.src = galleryImages[nextIndex].url;

    // Posicionamiento según dirección
    if (direction === 1) { // Siguiente (Desliza a la izquierda)
        fsSlider.style.transition = 'none';
        fsSlider.style.transform = 'translateX(0)';
        
        imgNext.style.order = 2;
        imgCurrent.style.order = 1;

        // Forzar reflujo e iniciar animación
        setTimeout(() => {
            fsSlider.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
            fsSlider.style.transform = 'translateX(-100%)';
        }, 30);

    } else { // Anterior (Desliza a la derecha)
        fsSlider.style.transition = 'none';
        fsSlider.style.transform = 'translateX(-100%)';
        
        imgNext.style.order = 1;
        imgCurrent.style.order = 2;

        setTimeout(() => {
            fsSlider.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)';
            fsSlider.style.transform = 'translateX(0)';
        }, 30);
    }

    // Efecto de opacidad en el texto
    fsText.style.opacity = 0;
    setTimeout(() => {
        fsText.innerText = galleryImages[nextIndex].text;
        fsText.style.opacity = 1;
    }, 250);

    currentGalleryIndex = nextIndex;
    updateFSIndicator();

    // Resetear el DOM después de la animación para el próximo slide
    setTimeout(() => {
        fsSlider.style.transition = 'none';
        fsSlider.style.transform = 'translateX(0)';
        imgCurrent.src = galleryImages[currentGalleryIndex].url;
        imgCurrent.style.order = 1;
        imgNext.style.order = 2;
        isAnimatingFS = false;
    }, 550);
}

// Actualizar barra de navegación dinámica
function updateFSIndicator() {
    fsCounter.innerText = currentGalleryIndex + 1;

    // Aprovechamos la variable global shapeList para rotar formas
    const shape = shapeList[currentGalleryIndex % shapeList.length];
    
    fsIndicator.style.webkitMaskImage = `url('${shape}')`;
    fsIndicator.style.maskImage = `url('${shape}')`;
}

// Botones de la barra de navegación
document.getElementById('fs-next').addEventListener('click', () => slideGallery(1));
document.getElementById('fs-prev').addEventListener('click', () => slideGallery(-1));

/* ------------------------------------------------------ Capitulo 01 ------------------------------------------------ */
const avatarList = [
    'avatar_01.png',
    'avatar_02.png',
    'avatar_04.png',
    'avatar_03.png'
];

const shapeList = [
    'mask_monte_perfil.png',
    'mask_sol.png',
    'mask_shape_triangle.png',
    'mascara_pildora_version_dos.png'
];

const borderRadiusList = [
    '20px 20px 95px 95px', 
    '20px 20px 20px 20px',
    '20px 50px 20px 50px', 
    '90px 90px 90px 90px'  
];

const themeColors = [
    { 
        light: { neon: '#ffb74d', bg: '#ffe0b2' }, 
        dark: { neon: '#f57c00', bg: '#4e3126' } // Naranja oscuro / Marrón
    },
    { 
        light: { neon: '#4a5572', bg: '#c8d0e6' }, 
        dark: { neon: '#7986cb', bg: '#30364e' } // Azul grisáceo oscuro
    },
    { 
        light: { neon: '#8e9eff', bg: '#c6d2ff' }, 
        dark: { neon: '#5c6bc0', bg: '#262e5c' } // Azul índigo oscuro
    },
    { 
        light: { neon: '#3f4b74', bg: '#c8e2e6' }, 
        dark: { neon: '#26a69a', bg: '#2c4044' } // Verde azulado oscuro (Teal)
    }
];

function applyCurrentThemeColors() {
    const isDark = document.body.classList.contains('dark-mode');
    
    // Usamos colorIndex en lugar de currentAvatarIndex
    const currentTheme = isDark ? themeColors[colorIndex].dark : themeColors[colorIndex].light;
    
    document.documentElement.style.setProperty('--neon-color', currentTheme.neon);
    document.documentElement.style.setProperty('--bg-color', currentTheme.bg);
}

let currentAvatarIndex = 0;
let colorIndex = 0;

setInterval(() => {
    colorIndex = (colorIndex + 1) % themeColors.length;
    applyCurrentThemeColors();
}, 4000);

// Referencias al DOM
const avatarImg = document.getElementById('main-avatar');
const btnPrev = document.getElementById('btn-prev-avatar');
const btnNext = document.getElementById('btn-next-avatar');
const btnSave = document.getElementById('btn-save-avatar');
const controlsPanel = document.getElementById('avatar-controls');
const shapeImg = document.querySelector('.shape-underlay');
const avatarDisplayContainer = document.querySelector('.avatar-display');
const profileDescCard = document.querySelector('.profile-description');


avatarImg.addEventListener('click', () => {
    // Al hacer clic en el avatar, mostramos la botonera
    controlsPanel.classList.remove('hidden-panel');

    if(profileDescCard) profileDescCard.classList.add('hidden-panel');
    
    currentAvatarIndex = (currentAvatarIndex + 1) % avatarList.length;
    avatarImg.src = avatarList[currentAvatarIndex];
});

document.addEventListener('DOMContentLoaded', () => {
    
    applyCurrentThemeColors();

    // Cargar avatar guardado
    const saved = localStorage.getItem('userSelectedAvatar');
    if (saved) {
        avatarImg.src = saved;
        const idx = avatarList.indexOf(saved);
        if(idx !== -1) currentAvatarIndex = idx;
    } else {
        avatarImg.src = avatarList[0];
    }
});
/**
 * Actualiza la imagen mostrada en el perfil
 */
function updateAvatarDisplay() {
    avatarImg.src = avatarList[currentAvatarIndex];

    avatarDisplayContainer.style.borderRadius = borderRadiusList[currentAvatarIndex];
    shapeImg.classList.remove('shape-anim'); // Quitamos la clase si ya existía
    void shapeImg.offsetWidth; // Forzamos un "reflow" para reiniciar la animación
    
    setTimeout(() => {
        shapeImg.src = shapeList[currentAvatarIndex];
        shapeImg.classList.add('shape-anim');
    }, 50); // Pequeño retraso para que el cambio se note con la animación
}

/**
 * Carga el avatar guardado en el navegador (si existe)
 */
function loadSavedAvatar() {
    const saved = localStorage.getItem('userSelectedAvatar');
    if (saved) {
        // Buscamos el índice que coincide con la URL guardada
        const index = avatarList.indexOf(saved);
        if (index !== -1) {
            currentAvatarIndex = index;
        } else {
            // Si la URL guardada no está en la lista actual, forzamos la primera
            avatarImg.src = saved; 
            return;
        }
    }
    updateAvatarDisplay();
}

// Eventos
btnNext.addEventListener('click', () => {
    currentAvatarIndex = (currentAvatarIndex + 1) % avatarList.length;
    updateAvatarDisplay();
});

btnPrev.addEventListener('click', () => {
    currentAvatarIndex = (currentAvatarIndex - 1 + avatarList.length) % avatarList.length;
    updateAvatarDisplay();
});

btnSave.addEventListener('click', () => {
    localStorage.setItem('userSelectedAvatar', avatarList[currentAvatarIndex]);
    localStorage.setItem('userSelectedShape', shapeList[currentAvatarIndex]); 
    localStorage.setItem('userProfileIndex', currentAvatarIndex); 
    
    controlsPanel.classList.add('hidden-panel');
    console.log("Perfil guardado localmente.");

    if(profileDescCard) profileDescCard.classList.remove('hidden-panel'); 
    console.log("Perfil guardado localmente.");
});

function loadSavedProfile() {
    const savedIndex = localStorage.getItem('userProfileIndex');
    
    if (savedIndex !== null) {
        currentAvatarIndex = parseInt(savedIndex);
        avatarImg.src = avatarList[currentAvatarIndex];
        shapeImg.src = shapeList[currentAvatarIndex];
        avatarDisplayContainer.style.borderRadius = borderRadiusList[currentAvatarIndex];
    } else {
        // Valores por defecto si no hay nada guardado
        avatarImg.src = avatarList[0];
        shapeImg.src = shapeList[0];
        avatarDisplayContainer.style.borderRadius = borderRadiusList[0];
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    loadSavedProfile()
});
// ------------------------------------ Lógica del Texto Expandible
document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.querySelector('.read-more-trigger');
    const container = document.getElementById('collapsible-text');
    const profileCard = document.querySelector('.profile-description'); 
    const mobileBtn = document.getElementById('mobile-expand-btn');

    if (trigger && container && profileCard) {
        
        // ESCRITORIO: Al hacer clic en los 3 puntos
        trigger.addEventListener('click', (e) => {
            e.stopPropagation(); 
            container.classList.remove('text-collapsed');
            container.classList.add('text-expanded');
            profileCard.style.cursor = 'pointer'; 
        });

        // MÓVIL: Al hacer clic en el botón de flecha
        if (mobileBtn) {
            mobileBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Evita que se dispare el cierre automático de la tarjeta
                profileCard.classList.toggle('card-expanded');
                profileCard.style.cursor = profileCard.classList.contains('card-expanded') ? 'pointer' : 'default';
            });
        }

        // AMBOS: Al hacer clic en cualquier parte de la tarjeta (Contrae)
        profileCard.addEventListener('click', () => {
            // Cierre en Escritorio
            if (container.classList.contains('text-expanded')) {
                container.classList.remove('text-expanded');
                container.classList.add('text-collapsed');
                profileCard.style.cursor = 'default'; 
            }
            
            // Cierre en Móvil
            if (profileCard.classList.contains('card-expanded')) {
                profileCard.classList.remove('card-expanded');
                profileCard.style.cursor = 'default';
            }
        });
    }
});

// ------------------------------------ Rotación Animada de la Imagen de Perfil
document.addEventListener('DOMContentLoaded', () => {
    const profileImg = document.querySelector('.desc-profile-img');
    
    if (profileImg && typeof extraImages !== 'undefined' && extraImages.length > 0) {
        
        setInterval(() => {
            profileImg.classList.add('img-updating');
            
            setTimeout(() => {
                const randomIndex = Math.floor(Math.random() * extraImages.length);
                profileImg.src = extraImages[randomIndex];
                
                profileImg.classList.remove('img-updating');
            }, 400); 
            
        }, 3000); 
    }
});

/* ------------------------------------------------------ Efecto Video Scroll (Scrubbing) ------------------------------------------------ */
const coverVideo = document.getElementById('dynamic-cover');
const capitulo01 = document.getElementById('Capitulo01');

// Variables para el suavizado de la animación
let targetScrollTime = 0;
let isVideoScrolling = false;

function renderVideoScroll() {
    if (!coverVideo.duration) return;
    
    coverVideo.currentTime += (targetScrollTime - coverVideo.currentTime) * 0.04;

    // Si aún no alcanza el punto exacto, sigue animando
    if (Math.abs(targetScrollTime - coverVideo.currentTime) > 0.01) {
        window.requestAnimationFrame(renderVideoScroll);
    } else {
        isVideoScrolling = false;
    }
}

window.addEventListener('scroll', () => {
    if (!coverVideo || !capitulo01) return;

    
    const scrollPosition = window.scrollY;
    const sectionTop = capitulo01.offsetTop;
    const sectionHeight = capitulo01.offsetHeight;
    const windowHeight = window.innerHeight;

    const start = sectionTop - windowHeight;
    const end = sectionTop + sectionHeight;
    
    let progress = (scrollPosition - start) / (end - start);
    
    progress = Math.max(0, Math.min(1, progress)); 

    if (coverVideo.duration) {
        targetScrollTime = progress * coverVideo.duration;
        
        if (!isVideoScrolling) {
            isVideoScrolling = true;
            window.requestAnimationFrame(renderVideoScroll);
        }
    }
});
/* ------------------------------------------------------ Welcome page ----------------------------------------------- */

const sequence = [
    { char: 'B', img: 'mask_shape_triangle.png' }, 
    { char: 'R', img: 'mask_spinner_dos.png' },
    { char: 'U', img: 'mask_flor_tres.png' },
    { char: 'M', img: 'mask_sol.png' },
    { char: 'A', img: 'mascara_cuadrado.png' },
    { char: 'BRUMA', img: 'mascara_pildora_version_dos.png', phrase: ""}
];

const extraImages = [
    'welcome_01.png',
    'welcome_02.png',
    'welcome_03.png',
    'welcome_04.png',
    'welcome_05.png'
];

let step = 0;
let currentExtraIndex = 0;
let burstInterval = null;

function startBurstMode() {
    const subtitleElement = document.getElementById('intro-subtitle');
    
    // Cambiamos la frase a la solicitada
    subtitleElement.innerText = "Moja el desierto de mi alma con tu mirar, tierna voz…";
    
    // Mostramos la primera imagen extra de forma estática
    updateIntroImage(); 
    
}


function runWelcomeSequence() {
    const charElement = document.getElementById('intro-char');
    const imageLayer = document.getElementById('intro-image-layer');
    const subtitleElement = document.getElementById('intro-subtitle'); 
    const controls = document.getElementById('welcome-controls');

    const updateStep = () => {
        if (step < sequence.length) {
            const data = sequence[step];

            charElement.classList.remove('active');

            setTimeout(() => {
                charElement.innerText = data.char;
                charElement.setAttribute('data-text', data.char); 
                imageLayer.style.backgroundImage = `url('${data.img}')`;
                
                if (data.char === 'BRUMA') {
                    charElement.classList.add('word-mode');
                } else {
                    charElement.classList.remove('word-mode');
                }
                
                
                charElement.classList.add('active');
                
                step++;
                
                if (data.char === 'BRUMA') {
                    setTimeout(() => {
                        
                        subtitleElement.innerText = data.phrase;
                        
                        
                        subtitleElement.classList.add('show');
                        subtitleElement.classList.add('flash-effect');
                        subtitleElement.classList.add('typing-effect');
                        
                    }, 500); 

                    setTimeout(() => {
                        controls.classList.add('controls-visible');
                        startBurstMode();
                    }, 2500); 
                } else {
                    
                    setTimeout(updateStep, 1200);
                }
            }, 400); 
        }
    };

    updateStep();
}

function updateIntroImage() {
    const imageLayer = document.getElementById('intro-image-layer');
    if (imageLayer) {
        // Aplicamos la imagen de la lista extraImages
        imageLayer.style.backgroundImage = `url('${extraImages[currentExtraIndex]}')`;
    }
}

function nextIntroImage() {
    currentExtraIndex = (currentExtraIndex + 1) % extraImages.length;
    updateIntroImage();
}

function prevIntroImage() {
    currentExtraIndex = (currentExtraIndex - 1 + extraImages.length) % extraImages.length;
    updateIntroImage();
}

document.addEventListener('DOMContentLoaded', () => {
    const welcomeButtons = document.querySelectorAll('.btn-step, .btn-start-action');
    const btnNextIntro = document.getElementById('btn-next-intro');
    const btnPrevIntro = document.getElementById('btn-prev-intro');

    if (btnNextIntro) {
        btnNextIntro.addEventListener('click', (e) => {
            e.stopPropagation(); // Evita interferencias con otros clics
            nextIntroImage();
        });
    }

    if (btnPrevIntro) {
        btnPrevIntro.addEventListener('click', (e) => {
            e.stopPropagation();
            prevIntroImage();
        });
    }
    welcomeButtons.forEach(button => {
        button.addEventListener('click', () => {
            
            if (burstInterval) {
                clearInterval(burstInterval);
                burstInterval = null;
            }
            
            button.classList.add('scale-up-animation');

            setTimeout(() => {
                button.classList.remove('scale-up-animation');
            }, 300);
        });
    });
});

function initIntroLottie() {
    const lottieContainer = document.getElementById('lottie-intro-overlay');
    if (lottieContainer) {
        lottie.loadAnimation({
            container: lottieContainer,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            path: 'spark.json' 
        });
    }
}

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', () => {
    // Iniciamos la secuencia
    initIntroLottie();
    runWelcomeSequence();

    // El botón para entrar sigue funcionando igual
    document.getElementById('startBtn')?.addEventListener('click', () => {
        document.getElementById('welcome-overlay').classList.add('fade-out');
        selectSong(0); 
    });
});

/* ----------------------------------------------------- Lottie Files Bruma Final ------------------------------------------------------------------------------- */

let brumaAnim1;
let brumaAnim2;

function initBrumaLottie() {
    const layer1 = document.getElementById('bruma-layer-1');
    const layer2 = document.getElementById('bruma-layer-2');

    const animConfig = {
        renderer: 'svg',
        loop: true,
        autoplay: false, 
        path: 'bruma.json',
        rendererSettings: { preserveAspectRatio: 'xMidYMid slice' }
    };

    if (layer1) brumaAnim1 = lottie.loadAnimation({ ...animConfig, container: layer1 });
    if (layer2) brumaAnim2 = lottie.loadAnimation({ ...animConfig, container: layer2 });
}


/* ----------------------------------------------------- Playlist ----------------------------------------------------------------------------------------------- */

const songs = [
    { 
        title: "Soñé", 
        artist: "Zoé", 
        phrase: "Pues no tengo nada que perder...", 
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(90, 50, 75, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#e8c5d8",      
            playText: "#3b2031",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(224, 214, 202, 0.4)", // Fondo de la barra
            seekThumb: "#e8c5d8",                   // Relleno de la barra
            cardBg: "rgba(90, 50, 75, 0.35)"
        },
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEima1IbHZWOYQjKNn4dhAWNdUI_iiIKxMOJjZWd3U0jlNXnQlnBulcto6CUI31_rQkGAQ5kh7hA8HbmgFpPF0-C4wCUhSmUdSxZvYBG8xH7iSp3ZfWvDUYooauT-KdU0Jk_sX9-mfM3I-UIXNq6Y-93F76RcsbCnf_gcg8hXn0KUtpayYRK_JO0Gf2xPWw/w406-h406/07.jpg", 
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEikM-2x-VJrZSzhH8mQIBDUPtYs9Lnl-SC_-Qy0T-YjOEZpCFPIAQpjSwUMpP9FshprLmMtlVTQwcWuo4IHZUfMBzFU8ojcpyUn8xcpMxuI2mZKV4L1HHZ5g73MBRLoK6-3gm4-GTKZuxk7ZyyglhonXAaEM13SdryoyZtFHvnPI04lVuqtGIXbOi2DAx8/w409-h377/1783880970930.png",
        src: "sone.m4a", 
        link: "https://open.spotify.com/intl-es/track/2VhJ4nrPorAbySEgO4V0BS",
        lyrics: [
            "Ruego al tiempo aquel momento",
            "En que mi mundo se paraba",
            "Entre tus labios",
            "Solo para revivir",
            "Derretirme una vez más",
            "Mirando tus ojos negros",
            "<br>",
            "<span class='lyrics-highlight'>Tengo ganas de ser aire</span>",
            "<span class='lyrics-highlight'>Y me respires para siempre</span>",
            "Pues no tengo nada que perder",
            "<br>",
            "Todo el tiempo estoy pensando en ti",
            "En el brillo del sol en un rincón del cielo",
            "Todo el tiempo estoy pensando en ti",
            "En el eco del mar que retumba en tus ojos, soñé",
            "<br>",
            "Solo para revivir",
            "Derretirme una vez más",
            "Mirando tus ojos negros",
            "<br>",
            "<span class='lyrics-highlight'>Tengo ganas de ser aire</span>",
            "<span class='lyrics-highlight'>Y me respires para siempre</span>",
            "Pues no tengo nada que perder"
        ]
    },
    {   title: "Droopy likes your Face", 
        artist: "Minecraft Volume Alpha", 
        phrase: "Entre cubos y nostalgia...", 
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(94, 201, 38, 0.22)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#866043",      
            playText: "#ffffff",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(134, 96, 67, 0.35)", // Fondo de la barra
            seekThumb: "#5ec926",                 // Relleno de la barra
            cardBg: "rgba(109, 160, 82, 0.25)"
        },  
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjcLlO7CCclC9xgFURexMSs5YUzyljb461zQuNp88tVCKkdzEDejJfjw7yJqkSi9T9KzPWzNvKxa8CsrKm0_sJ94NYAPor-mu9MQ7_p5jhwWWS5UMrGUNCKXEI4YylOHR7C03vNXvZTLmXkRMvKc9N8CK02DMKbLODnd9lwMU90_40f49UOhOZGaU_-t60/w304-h507/1783881677788.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiYA9JFGnmzLKIhmwtyy3JimNGHTFg8cXoknIPVR_DM2J-LRxvfX4MhklD3xLGkb7ZOyDyyhsuWXLA6zOSLr2uQibClGQoETpfKGBfiYn5frqtOtFHjc4sMRcS2Uhr62OGSplpKt7qbjp3hyphenhyphenf84nSFgQ4YToMRs9a0eFGaZQ53hB0pXQ5av5CK2bWtPC9M/s640/minecraft.jpg", 
        src: "minecraft_uno.m4a", 
        link: "https://open.spotify.com/intl-es/track/0kZEfdlIq3sfQklsGcUZDm",
        lyrics: [
            "Entre cubos y nostalgia, construí una ciudad,",
            "con torres de recuerdos suspendidas sobre el mar.",
            "Cada detalle parecía perfecto al mirar,",
            "como si el tiempo hubiera decidido no avanzar.",
            "Y sin darme cuenta empecé a imaginar,",
            "más de lo que realmente pude encontrar.",
            "<br>",
            "Entre cubos y nostalgia levanté un lugar,",
            "hecho de momentos que no dejan de brillar.",
            "Pero algunas luces nacen de mi propia visión,",
            "y confundo lo que fue con lo que quiso el corazón.",
            "<span class='lyrics-highlight'>Hay caminos que embellece la distancia al recordar,</span>",
            "<span class='lyrics-highlight'>como texturas que se suavizan al cargar.</span>"
        ]
    },
    {   title: "Labios rotos", 
        artist: "Zoé", 
        phrase: "En el desierto de mi alma...", 
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(90, 50, 75, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#e8c5d8",      
            playText: "#3b2031",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(224, 214, 202, 0.4)", // Fondo de la barra
            seekThumb: "#e8c5d8",                   // Relleno de la barra
            cardBg: "rgba(90, 50, 75, 0.1)",
            cardBg: "rgba(90, 50, 75, 0.35)"
        },
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2Bna2H2hKJxS-OayFMBlafTVq11tOVcmYs5DecDwWAQpjU3hoA80u8jlhM2o-unXY24tgYZmlxe9TJbEJoLDd1Y_7VVNgqyQjhHBNteH7hC2DfpLkeW25UyLi-Sevx9tViDJBpEM5TbJZEwgTLwHBqDiKPgIuSqhFXaHQFDnHXsumQ8u_trZPNssc3-I/w434-h309/1783880991778.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEima1IbHZWOYQjKNn4dhAWNdUI_iiIKxMOJjZWd3U0jlNXnQlnBulcto6CUI31_rQkGAQ5kh7hA8HbmgFpPF0-C4wCUhSmUdSxZvYBG8xH7iSp3ZfWvDUYooauT-KdU0Jk_sX9-mfM3I-UIXNq6Y-93F76RcsbCnf_gcg8hXn0KUtpayYRK_JO0Gf2xPWw/w406-h406/07.jpg", 
        src: "labiosrotos.m4a", 
        link: "https://share.google/aimode/FJutnTOeOMxUojUVq",
        lyrics: [
            "Moja el desierto de mi alma",
            "Con tu mirar, con tu tierna voz",
            "Con tu mano en mi mano",
            "Por la eternidad",
            "<br>",
            "<span class='lyrics-highlight'>Y entrégame esos labios rotos</span>",
            "<span class='lyrics-highlight'>Los quiero besar, los quiero curar</span>",
            "Los voy a cuidar",
            "Con todo mi amor",
            "<br>",
            "Es raro el amor, ah-ah-ah-ah",
            "Es raro el amor, ah-ah-ah",
            "Que se te aparece",
            "Cuando menos piensas"
        ] 
    },
    {   title: "Tarde", 
        artist: "Siddhartha", 
        phrase: "Tarde se me hacía para volver a verte...", 
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(216, 123, 90, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#d87b5a",      
            playText: "#2e2a28",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(228, 219, 204, 0.5)", // Fondo de la barra
            seekThumb: "#d87b5a",                   // Relleno de la barra
            cardBg: "rgba(216, 123, 90, 0.35)"
        },
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgXFqGjXFOS8CJcehWdxs_1tatbC-ggFlvUeXbVt0X5CQ2W-d8VpugSo8pa5CnGyngkFeK1PEP6J5MdOJ4f-tz7en_bclntaKFy405QnFVKQoMLhaKjOP9B6bA0JM3c5VdCfPC53IVw5c_1f61qKYZgtEgLhyphenhyphenpt7meGVIitoF1uJ0knzHSIMPqcS0Ddsew/w410-h410/1783881029450.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgt0-DKA8wgFgXwbm7z0Oow1a_fEOMbOb6gn-0gsGkZpBkJT8mSuAjWl-Kr9d243MLMzvU-Knx3pZxPJg4ySuca03k6CihrEQDvj4cVouEZYlFcQBVydNsfKt0VahZRkQdnP0SIamCmDYgbutZXqPksp7wSmzfSSRyFFZbTFldwEhVo2pT36yNHh2tm_FQ/s2048/01.jpg", 
        src: "tarde.m4a", 
        link: "https://share.google/aimode/1N4OOnvlG6KLJVtCE",
        lyrics: [
            "Tarde se me hacia por volver a verte",
            "Mientras tu dormías visité tu mente",
            "Y el sueño nos reunió en un bosque de cámara lenta",
            "Y un árbol pronunció tu nombre",
            "<br>",
            "<span class='lyrics-highlight'>Ahora solo tú y yo, y los ojos abiertos</span>",
            "<span class='lyrics-highlight'>Ahora solo tú y yo, y nosotros despiertos</span>",
            "Brillas como Luna en el camino",
            "<br>",
            "Tarde se me hacía por poder tenerte",
            "Mientras tú dormías visité tu mente",
            "Y el sueño nos reunió en un bosque de cámara lenta",
            "Y un árbol pronunció tu nombre"
        ] 
    },
    {   title: "Me hace falta", 
        artist: "Siddhartha", 
        phrase: "Con la luz intermitente, Vibra tu frecuencia...",
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(31, 89, 153, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#d9b88c",      
            playText: "#1a2b4c",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(217, 184, 140, 0.4)", // Fondo de la barra
            seekThumb: "#d9b88c",                   // Relleno de la barra
            cardBg: "rgba(31, 89, 153, 0.35)"
        }, 
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgXFqGjXFOS8CJcehWdxs_1tatbC-ggFlvUeXbVt0X5CQ2W-d8VpugSo8pa5CnGyngkFeK1PEP6J5MdOJ4f-tz7en_bclntaKFy405QnFVKQoMLhaKjOP9B6bA0JM3c5VdCfPC53IVw5c_1f61qKYZgtEgLhyphenhyphenpt7meGVIitoF1uJ0knzHSIMPqcS0Ddsew/w410-h410/1783881029450.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi1BJ1UJGVoDghTFUclWrGh898veap51WjJFXkl2dYioJN9zdD5527Ll_hRC7IzAVqmb3Z-qb-shPqAAfbaHq9_vUIFEh13qRXK-uG-h8PXhiQI_J9tp73F9e7Mav38wySSXvoNXwwy4wkLlKb5uGCVg1_fZ_OZsjyA-ygRae9xMJiH-pQFjyEysKX9oj8/w410-h410/03.jpg", 
        src: "me_hace_falta.mp3", 
        link: "https://open.spotify.com/intl-es/track/7EAr8k0WiV9ybItof6utFj",
        lyrics: [
            "Sueño tu silencio y te recuerdo",
            "Sin dudarte en ninguna parte",
            "Luego yo te suelto y presiento",
            "Que es momento de esperarte",
            "Oh me hace falta verte hoy",
            "<br>",
            "Sé que somos diferentes",
            "Y aunque todo esté en la mente",
            "Quien manda es el corazón",
            "Que abre y cierra su telón",
            "<br>",
            "<span class='lyrics-highlight'>Con la luz intermitente nos miramos ciegamente</span>",
            "<span class='lyrics-highlight'>Y aunque duerma sale el sol</span>",
            "<br>",
            "Vibra tu frecuencia en mi cabeza",
            "Como una frase interminable",
            "Surgen melodías con tu acento",
            "En todas partes"
        ] 
    },
    {   title: "Tears", 
        artist: "Minecraft", 
        phrase: "Fantastica geometría multicolor...",
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(94, 201, 38, 0.22)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#866043",      
            playText: "#ffffff",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(134, 96, 67, 0.35)", // Fondo de la barra
            seekThumb: "#5ec926",                 // Relleno de la barra
            cardBg: "rgba(109, 160, 82, 0.25)"
        },   
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjcLlO7CCclC9xgFURexMSs5YUzyljb461zQuNp88tVCKkdzEDejJfjw7yJqkSi9T9KzPWzNvKxa8CsrKm0_sJ94NYAPor-mu9MQ7_p5jhwWWS5UMrGUNCKXEI4YylOHR7C03vNXvZTLmXkRMvKc9N8CK02DMKbLODnd9lwMU90_40f49UOhOZGaU_-t60/w304-h507/1783881677788.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiYA9JFGnmzLKIhmwtyy3JimNGHTFg8cXoknIPVR_DM2J-LRxvfX4MhklD3xLGkb7ZOyDyyhsuWXLA6zOSLr2uQibClGQoETpfKGBfiYn5frqtOtFHjc4sMRcS2Uhr62OGSplpKt7qbjp3hyphenhyphenf84nSFgQ4YToMRs9a0eFGaZQ53hB0pXQ5av5CK2bWtPC9M/s640/minecraft.jpg", 
        src: "minecraft_dos.m4a", 
        link: "https://open.spotify.com/intl-es/track/0kZEfdlIq3sfQklsGcUZDm",
        lyrics: [
            "Fantástica geometría multicolor,",
            "dibujas rutas donde no veía dirección,",
            "cuadrados, círculos girando alrededor,",
            "como un rompecabezas cantando una canción.",
            "Pensé que el mapa estaba roto al caminar,",
            "pero las piezas aprendieron a encajar.",
            "<br>",
            "Saltando entre caminos que cambiaron de lugar,",
            "persiguiendo posibilidades sin terminar,",
            "cada error pintó una línea diferente,",
            "cada vuelta hizo el paisaje más consciente.",
            "<span class='lyrics-highlight'>Lo que parecía un desorden al pasar,</span>",
            "<span class='lyrics-highlight'>era otro rumbo intentando despertar.</span>"
        ] 
    },
    {   title: "Vía lactea", 
        artist: "Zoé", 
        phrase: "Del prisma de tus ojos, en mi casco de astronauta...",
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(90, 50, 75, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#e8c5d8",      
            playText: "#3b2031",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(224, 214, 202, 0.4)", // Fondo de la barra
            seekThumb: "#e8c5d8",                   // Relleno de la barra
            cardBg: "rgba(90, 50, 75, 0.35)"
        }, 
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEikM-2x-VJrZSzhH8mQIBDUPtYs9Lnl-SC_-Qy0T-YjOEZpCFPIAQpjSwUMpP9FshprLmMtlVTQwcWuo4IHZUfMBzFU8ojcpyUn8xcpMxuI2mZKV4L1HHZ5g73MBRLoK6-3gm4-GTKZuxk7ZyyglhonXAaEM13SdryoyZtFHvnPI04lVuqtGIXbOi2DAx8/w409-h377/1783880970930.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEima1IbHZWOYQjKNn4dhAWNdUI_iiIKxMOJjZWd3U0jlNXnQlnBulcto6CUI31_rQkGAQ5kh7hA8HbmgFpPF0-C4wCUhSmUdSxZvYBG8xH7iSp3ZfWvDUYooauT-KdU0Jk_sX9-mfM3I-UIXNq6Y-93F76RcsbCnf_gcg8hXn0KUtpayYRK_JO0Gf2xPWw/w406-h406/07.jpg", 
        src: "via_lactea.mp3", 
        link: "https://open.spotify.com/intl-es/track/1nquycJ4zLhrT23rwtH5Wj", 
        lyrics: [
            "Y en la alfombra de tus sueños",
            "Soy el rayo vagabundo",
            "Y desmaya, y dolece",
            "Pero no se apaga",
            "<br>",
            "<span class='lyrics-highlight'>Y todas las noches bajo la vía láctea</span>",
            "<span class='lyrics-highlight'>Parecen eternas si tú no estás</span>",
            "Todas las noches, desde mi ventana",
            "Conjuro tu nombre inmortal",
            "<br>",
            "Vía láctea, vía láctea, vía láctea",
            "Si tú no estás",
            "Vía láctea, vía láctea, vía láctea",
            "Y sé que te vuelvo a encontrar"
        ]
    },
    {   title: "Bruma", 
        artist: "León Larregui", 
        phrase: "Dar sin esperar nada a cambio...",
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(92, 139, 176, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#5c8bb0",      
            playText: "#1c1d21",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(92, 139, 176, 0.3)", // Fondo de la barra
            seekThumb: "#5c8bb0",                   // Relleno de la barra
            cardBg: "rgba(92, 139, 176, 0.35)"
        },  
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2Bna2H2hKJxS-OayFMBlafTVq11tOVcmYs5DecDwWAQpjU3hoA80u8jlhM2o-unXY24tgYZmlxe9TJbEJoLDd1Y_7VVNgqyQjhHBNteH7hC2DfpLkeW25UyLi-Sevx9tViDJBpEM5TbJZEwgTLwHBqDiKPgIuSqhFXaHQFDnHXsumQ8u_trZPNssc3-I/w434-h309/1783880991778.png",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAKhj6DATZm2qKUx11gFHedys-WEO3UfFgUQ&s", 
        src: "bruma.m4a", 
        link: "https://share.google/aimode/uegIMAnAy3DAhwNIg",
        lyrics: [
            "Melodías de otra dimensión",
            "Tú que vas y yo que vengo",
            "Nubes grises como un edredón",
            "Cubren todo el hemisferio",
            "<br>",
            "Soledad que me desgarra",
            "Esperanza desmembrada, oh",
            "<br>",
            "<span class='lyrics-highlight'>Tú das amor y no esperas nada a cambio</span>",
            "<span class='lyrics-highlight'>Tú sabes bien que el amor no se arrebata, nene</span>",
            "<br>",
            "Espejismos de mi otro yo",
            "Entre aplausos y nostalgia"
        ]
    },
    {   title: "Velur", 
        artist: "Zoé", 
        phrase: "Me ajusto, pero no me aplaco, echa formol al corazón...", 
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(153, 43, 50, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#bd4f56",      
            playText: "#2f1b1a",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(237, 230, 220, 0.5)", // Fondo de la barra
            seekThumb: "#bd4f56",                   // Relleno de la barra
            cardBg: "rgba(153, 43, 50, 0.35)"
        }, 
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEikM-2x-VJrZSzhH8mQIBDUPtYs9Lnl-SC_-Qy0T-YjOEZpCFPIAQpjSwUMpP9FshprLmMtlVTQwcWuo4IHZUfMBzFU8ojcpyUn8xcpMxuI2mZKV4L1HHZ5g73MBRLoK6-3gm4-GTKZuxk7ZyyglhonXAaEM13SdryoyZtFHvnPI04lVuqtGIXbOi2DAx8/w409-h377/1783880970930.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEglR2h5TdvBAbiEFfo_761w2jK-6S0iKbxg8z5F2fVGk5ehYctbP4fDMYhCUkm-7FUYPVcjD4_s-naBNPlEDBex5UsGiIgwiWNau-Tcn1z-BfOsQcX7XNYXE7wk2das0Sh9yKldCsliXi-8Ih3LxQL4rdBq53EcuBMr9WagG74fzPxQ6Qcgv6qnL1udgYs/w424-h424/02.png", 
        src: "velur.m4a", 
        link: "https://open.spotify.com/intl-es/track/6Bpw7j4WL3IwdM1xLPcH7Q",
        lyrics: [
            "Devórame, desolación, arrójame",
            "Mejor me voy, no quiero estar aquí",
            "Juré ser fiel, ser parque de tu piel",
            "Ya no hay nada, no queda más velur",
            "<br>",
            "Oh, oh",
            "Ni rosas ni avellanas",
            "<br>",
            "Desvísteme, prepárame",
            "<span class='lyrics-highlight'>Echa el formol</span>",
            "<span class='lyrics-highlight'>Al corazón</span>"
        ]
    },
    {   title: "Doma", 
        artist: "Jósean Log", 
        phrase: "De este desparpajo, yo de esta no me rajo...", 
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(15, 20, 35, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#5ec926",      
            playText: "#0f1423",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(94, 201, 38, 0.25)", // Fondo de la barra
            seekThumb: "#5ec926",                  // Relleno de la barra
            cardBg: "rgba(15, 20, 35, 0.35)"
        }, 
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEghzcEbx9GeXJbabInJJ7Sv-jFoHgZOyN8jwz-qRbbBTt939nfLhQpH9mk4uTiMfv0VVcefxfNbWYM5XgHURdgZlSq8sL9WFSVFATlj_Q7QyWBNois7EPw3Qj0omiEdgDCYBYmOvAuIZCHPU3PCCK5_k6TBqzqxFlZhChVIkhjYi14zZtQ_QBlnsqanwek/w334-h445/1783881050324.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhWO6D8XXJ0D4OopDrmI3FT-H9akpVLPm3rXopCV20-G5-j3tLtPacjI40qtoBUxUeXrCAqUpPcNMjrMwqiKK7dGje_hefGiejVLGec4nfrzLVJknjknKIQsJLdhx70sIRRK3d2147h5e-KTWnJNHaqioYoq5a9ytT1nfjEN6m9jo7FGxlMp3G9H3_2gNo/w428-h428/04.jpg", 
        src: "doma.mp3", 
        link: "https://open.spotify.com/intl-es/track/58cLm4PaHNt8DDr9ayZnNz",
        lyrics: [
            "Debo buscar dentro de tanto desperfecto",
            "La moraleja de este cuento",
            "Debo domar tu corazón",
            "<br>",
            "Y debo de enterrar el filo de tu espada",
            "En los secretos de tu almohada",
            "Hasta que entiendas la lección",
            "<br>",
            "<span class='lyrics-highlight'>Debo llegar al fondo de este desparpajo</span>",
            "<span class='lyrics-highlight'>Que yo de esta no me rajo</span>",
            "Hasta domar tu corazón"
        ]
    },
    {   title: "Búscame otra vez", 
        artist: "Kevin Kaarl", 
        phrase: "Cariño, te he esperado, buscame otra vez...", 
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(45, 20, 22, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#d46b33",      
            playText: "#24100a",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(212, 107, 51, 0.3)", // Fondo de la barra
            seekThumb: "#d46b33",                  // Relleno de la barra
            cardBg: "rgba(45, 20, 22, 0.35)"
        }, 
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgBlbkJejoxd621lsUn9MjMMfOmOZ8JBVjJp61N_HuVQ_C7ZjtCg89aax8piSYXk7oNw38PepoyoMrRJ8wpaNFqGDnLFQXCh0xAymHxeBRJR8dGmSL-0lYabPoIOX26qlQv7jgkgCiWDtwV7-ji_s3JMkDq7P0eDB2yf5z8NkJoL0Yewu19h3ba00IHHHg/w343-h378/1783881013290.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg7VpIG5mPwtMYcaPlztJ3MVe0ygWZntZwuKRlW7JdhwosO8bNMaeKZTka_xK14NdN45aISMCnut189fbSN1SsVnfK6sUL9WP1HFqR7gQqeCzqYj16GMwA6St_M__3tSCQ2vuq_qwwdoK0wgDqvDsl1LAIvtqYUzL2uSTxQhtbyYT3KWZArZ8-DxHv9DXg/w440-h440/06.jpg", 
        src: "buscame_otravez.mp3", 
        link: "https://open.spotify.com/intl-es/track/4YnjesWFrSEkhwERM5Fhj7",
        lyrics: [
            "Cariño, te he esperado de diciembre para acá",
            "Deseando que me digas que no me vaya a marchar",
            "Dormítate en mi pecho mientras cantas la canción",
            "O acuéstate en el techo hasta que se nos vaya el sol",
            "<br>",
            "Búscame otra vez",
            "Tal vez siga aquí",
            "Búscame otra vez",
            "<br>",
            "Quisimos tanto hasta perdernos y llorarnos al dormir",
            "No había notado que tus labios ya no estaban para mí",
            "<span class='lyrics-highlight'>Hay muchas cosas que no dije y sé que estuvieron muy mal</span>",
            "<span class='lyrics-highlight'>Pero quisiera regresarme y sostenerte una vez más</span>"
        ] 
    },
    {   title: "Unicos", 
        artist: "Siddhartha", 
        phrase: "Veinte millas de calor... y otra vez...", 
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(216, 123, 90, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#d87b5a",      
            playText: "#2e2a28",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(228, 219, 204, 0.5)", // Fondo de la barra
            seekThumb: "#d87b5a",                   // Relleno de la barra
            cardBg: "rgba(216, 123, 90, 0.35)"
        },
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgXFqGjXFOS8CJcehWdxs_1tatbC-ggFlvUeXbVt0X5CQ2W-d8VpugSo8pa5CnGyngkFeK1PEP6J5MdOJ4f-tz7en_bclntaKFy405QnFVKQoMLhaKjOP9B6bA0JM3c5VdCfPC53IVw5c_1f61qKYZgtEgLhyphenhyphenpt7meGVIitoF1uJ0knzHSIMPqcS0Ddsew/w410-h410/1783881029450.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgt0-DKA8wgFgXwbm7z0Oow1a_fEOMbOb6gn-0gsGkZpBkJT8mSuAjWl-Kr9d243MLMzvU-Knx3pZxPJg4ySuca03k6CihrEQDvj4cVouEZYlFcQBVydNsfKt0VahZRkQdnP0SIamCmDYgbutZXqPksp7wSmzfSSRyFFZbTFldwEhVo2pT36yNHh2tm_FQ/s2048/01.jpg", 
        src: "Unicos.mp3",  
        link: "https://share.google/aimode/zGdg3R3v1hB7VW9NG",
        lyrics: [
            "Veinte millas de calor",
            "Y el camino no tiene retorno",
            "Algo pasa entre tú y yo",
            "Sudo gotas de licor y polvo",
            "<br>",
            "<span class='lyrics-highlight'>Y ahora que te vuelvo a ver</span>",
            "<span class='lyrics-highlight'>Ya no quiero amanecer tan solo</span>",
            "Otra vez",
            "<br>",
            "Porque ahora somos únicos, los únicos",
            "<br>",
            "Y ahora que te vuelvo a ver",
            "Ya no quiero amanecer tan solo",
            "<br>",
            "Veinte millas de calor",
            "Y el camino que se hundió en el polvo",
            "Una ráfaga de amor",
            "Lentamente sacudió el entorno"
        ]
    },
    {   title: "Mice on venus", 
        artist: "Minecraft", 
        phrase: "Calma, curiosidad, antender y ganas de...",
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(94, 201, 38, 0.22)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#866043",      
            playText: "#ffffff",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(134, 96, 67, 0.35)", // Fondo de la barra
            seekThumb: "#5ec926",                 // Relleno de la barra
            cardBg: "rgba(109, 160, 82, 0.25)"
        },  
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjcLlO7CCclC9xgFURexMSs5YUzyljb461zQuNp88tVCKkdzEDejJfjw7yJqkSi9T9KzPWzNvKxa8CsrKm0_sJ94NYAPor-mu9MQ7_p5jhwWWS5UMrGUNCKXEI4YylOHR7C03vNXvZTLmXkRMvKc9N8CK02DMKbLODnd9lwMU90_40f49UOhOZGaU_-t60/w304-h507/1783881677788.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiYA9JFGnmzLKIhmwtyy3JimNGHTFg8cXoknIPVR_DM2J-LRxvfX4MhklD3xLGkb7ZOyDyyhsuWXLA6zOSLr2uQibClGQoETpfKGBfiYn5frqtOtFHjc4sMRcS2Uhr62OGSplpKt7qbjp3hyphenhyphenf84nSFgQ4YToMRs9a0eFGaZQ53hB0pXQ5av5CK2bWtPC9M/s640/minecraft.jpg", 
        src: "mice_on_venus.mp3",  
        link: "https://share.google/aimode/8qZ0Jop9EApVncwKy",
        lyrics: [
            "Calma en los caminos que no recorrí,",
            "luces de bloques al caer la tarde gris,",
            "curiosidad por todo lo que pudo ser,",
            "intentar entender lo que no supe ver.",
            "Guardo los momentos donde el tiempo se escondió,",
            "y las preguntas que el silencio me dejó.",
            "<br>",
            "Entre paisajes que construimos sin hablar,",
            "quedan recuerdos que no quieren terminar,",
            "acepto el cambio aunque no sepa bien por qué,",
            "si cada despedida guarda algo de ayer.",
            "<span class='lyrics-highlight'>Hay cariño en las huellas que el viento no borró,</span>",
            "<span class='lyrics-highlight'>aunque el mapa haya cambiado de dirección.</span>"
        ]
    },
    {   title: "Venus", 
        artist: "Zoé", 
        phrase: "Vienes como el mar, vuelta en un ciclo...", 
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(92, 139, 176, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#5c8bb0",      
            playText: "#1c1d21",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(92, 139, 176, 0.3)", // Fondo de la barra
            seekThumb: "#5c8bb0",                   // Relleno de la barra
            cardBg: "rgba(92, 139, 176, 0.35)"
        },
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2Bna2H2hKJxS-OayFMBlafTVq11tOVcmYs5DecDwWAQpjU3hoA80u8jlhM2o-unXY24tgYZmlxe9TJbEJoLDd1Y_7VVNgqyQjhHBNteH7hC2DfpLkeW25UyLi-Sevx9tViDJBpEM5TbJZEwgTLwHBqDiKPgIuSqhFXaHQFDnHXsumQ8u_trZPNssc3-I/w434-h309/1783880991778.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi9-3szxoaDFXIFpp996-tMlrrkyu4QCHEKKbqg297tG_oTPZJ-AsreA4BfZLE8MRrJHp31O6i5eUzvVpgXKJR0bCL9IfPjn7cCsBvmwmAoVrTcJD14wkGWXrrcq0SzrWE-eTojejt6f5bKFc_pgVQ7jREgjPlfBJpX12ww8PFp9adPI91cu6L3p5WMA68/w454-h454/05.jpg", 
        src: "venus.mp3",  
        link: "https://share.google/aimode/FGdQBB0D4nyfNwScf",
        lyrics: [
            "Vienes como el mar, vuelta en un ciclo",
            "Vienes y te vas, como una Venus te apareces",
            "Me hundiré en tus olas",
            "Y que nos lleve la corriente",
            "<br>",
            "Será porque te quiero, será porque es así",
            "Sé que no es real y nadie es propiedad",
            "Pero te siento mío",
            "Sé que es real y no me perteneces",
            "<br>"
        ]
    },
    {   title: "Ser parte", 
        artist: "Siddhartha", 
        phrase: "Reinventarme y ser parte de tú ser, al final me guiare por tí.", 
        colors: {
            // navBg usa rgba (el último valor es la opacidad, 0.2 = 20%)
            navBg: "rgba(216, 123, 90, 0.25)", 
            navText: "#ffffff",
            
            // playBg usa un color sólido (Hexadecimal)
            playBg: "#d87b5a",      
            playText: "#2e2a28",
            
            // La barra de progreso (Seekbar)
            seekTrack: "rgba(228, 219, 204, 0.5)", // Fondo de la barra
            seekThumb: "#d87b5a",                   // Relleno de la barra
            cardBg: "rgba(216, 123, 90, 0.35)"
        },
        artistImg: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgXFqGjXFOS8CJcehWdxs_1tatbC-ggFlvUeXbVt0X5CQ2W-d8VpugSo8pa5CnGyngkFeK1PEP6J5MdOJ4f-tz7en_bclntaKFy405QnFVKQoMLhaKjOP9B6bA0JM3c5VdCfPC53IVw5c_1f61qKYZgtEgLhyphenhyphenpt7meGVIitoF1uJ0knzHSIMPqcS0Ddsew/w410-h410/1783881029450.png",
        cover: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgt0-DKA8wgFgXwbm7z0Oow1a_fEOMbOb6gn-0gsGkZpBkJT8mSuAjWl-Kr9d243MLMzvU-Knx3pZxPJg4ySuca03k6CihrEQDvj4cVouEZYlFcQBVydNsfKt0VahZRkQdnP0SIamCmDYgbutZXqPksp7wSmzfSSRyFFZbTFldwEhVo2pT36yNHh2tm_FQ/s2048/01.jpg", 
        src: "ser_parte.mp3",  
        link: "https://share.google/aimode/hMmWd26Wkbf9XoTUs",
        lyrics: [
            "Tu, tus ojos brillantes",
            "Y el olor de la fauna y la sal se transpira",
            "Tu, tu boca dormida",
            "Y el sabor del amor natural, se desliza",
            "<br>",
            "Quiero ser el calor, para despertarte",
            "Puedo reinventarme y ser parte de tu ser",
            "En la orilla del mar, quiero desnudarte",
            "Y volar en el viento, ser parte de tu ser",
            "<br>",
            "<span class='lyrics-highlight'>Y al final, si todo va a cambiar</span>",
            "<span class='lyrics-highlight'>Yo me guiaré por ti, hasta la inmensidad</span>",
            "Te admiraré y quizá, ya no recuerde nada",
            "Te llevaré conmigo, hasta la inmensidad"
        ]
    }
];

const maskFiles = [
    'mascara_cuadrado.png',
    'mascara_pildora_version_dos.png',
    'mask.png',
    'mask_shape_spiner.png',
    'mask_shape_triangle.png'
];

let currentMaskIndex = 0;
let maskInterval = null;
let isShuffle = false;
let isRepeat = false;
let favoriteSongs = JSON.parse(localStorage.getItem('favoriteSongs')) || [];


let wordInterval;

function typeWriter(text, targetId = 'typewriter-text') {
    const container = document.getElementById(targetId);
    
    if (!container) return;

    if (text.length > 40) {
        container.classList.add('long-text-mode');
    } else {
        container.classList.remove('long-text-mode');
    }

    container.innerHTML = ""; 
    clearInterval(wordInterval); 

    const words = text.split(" "); 
    let i = 0;

    wordInterval = setInterval(() => {
        if (i < words.length) {
            const wordSpan = document.createElement('span');
            wordSpan.classList.add('word');
            wordSpan.innerHTML = words[i] + "&nbsp;"; 
            
            // Color especial para la última palabra
            if (i === words.length - 1) wordSpan.style.color = "#709fde"; 

            container.appendChild(wordSpan);
            i++;
        } else {
            clearInterval(wordInterval);
        }
    }, 250); 
}

let currentSongIndex = 0;
const audio = document.getElementById('mainAudio');
const playBtn = document.getElementById('playBtn');
const playlistContainer = document.getElementById('playlist');
const songBtn = document.getElementById('SongBtn');
let isVideoHidden = false;
let isLyricsMode = false;

function toggleVideo(e) {
    e.stopPropagation(); // Evita que se dispare el evento click de la canción
    isVideoHidden = !isVideoHidden;
    
    const staticImg = document.getElementById('static-cover-fallback');
    const btnIcon = e.currentTarget.querySelector('.material-symbols-outlined');

    if (isVideoHidden) {
        staticImg.src = songs[currentSongIndex].cover;
        staticImg.classList.add('show-static');
        btnIcon.textContent = "videocam"; // Icono indicando que puede volver a encenderlo
    } else {
        staticImg.classList.remove('show-static');
        btnIcon.textContent = "videocam_off";
    }
}

function toggleLyricsMode(e) {
    if (e) e.preventDefault(); // Evita que la página salte al hacer clic en el link
    isLyricsMode = !isLyricsMode;
    
    const overlay = document.getElementById('lyrics-overlay');
    const navLinkIcon = document.querySelector('#nav-item-letra .nav__link');
    
    if (isLyricsMode) {
        overlay.classList.add('active');
        if(navLinkIcon) navLinkIcon.classList.add('active-link');
        renderLyricsInOverlay();
    } else {
        overlay.classList.remove('active');
        if(navLinkIcon) navLinkIcon.classList.remove('active-link');
    }
}

function renderLyricsInOverlay() {
    const currentSong = songs[currentSongIndex];
    const lyricsDiv = document.getElementById('lyrics-content');
    if (!lyricsDiv) return;
    
    const lyricsData = currentSong.lyrics || ["Letras no disponibles aún."];
    const lyricsHTML = lyricsData.map(line => {
        if (line.includes('lyrics-highlight') || line === '<br>') return line;
        return `<div class="lyrics-line" style="color: var(--black-color);">${line}</div>`;
    }).join('');
    
    lyricsDiv.innerHTML = `<div class="lyrics-container" style="padding: 0;">${lyricsHTML}</div>`;
}

function loadPlaylist() {
    playlistContainer.innerHTML = ''; 
    songs.forEach((song, index) => {
        const div = createSongElement(song, index, index === currentSongIndex);
        playlistContainer.appendChild(div);
    });
    
    // Si la capa de letras está abierta, la actualizamos automáticamente al cambiar de canción
    if (isLyricsMode) {
        renderLyricsInOverlay();
    }
}

function createSongElement(song, index, isActive) {
    const div = document.createElement('div');
    div.className = `song-item ${isActive ? 'active' : ''}`;
    
    div.onclick = () => {
        if (isLyricsMode && index !== currentSongIndex) {
            isLyricsMode = false;
        }
        selectSong(index);
        addMagneticEffect(this);
        triggerVerticalPushEffect(this);
    };

    const isFav = favoriteSongs.includes(song.title);
    const favIcon = isFav ? `<span class="material-symbols-outlined fav-indicator" style="font-size: 18px; color: #709fde; margin-left: 10px;">favorite</span>` : '';

    // Lógica para el formato del texto: En línea si está activa, apilado si no.
    const titleArtistHTML = isActive 
        ? `<h4>${song.title} – ${song.artist}${favIcon}</h4>` 
        : `<h4>${song.title}${favIcon}</h4><p>${song.artist}</p>`;

    // NOTA: Se eliminó la variable ${actionButtons} que causaba el error.
    div.innerHTML = `
        <div class="cover-song">
            <img src="${song.cover}" alt="cover">
        </div>
        <div class="song-content">
            <div class="song-info">
                ${titleArtistHTML}
            </div>
        </div>
    `;

    // NOTA: Se eliminó el bloque que buscaba .btn-lyrics y .btn-video porque ya son globales.

    return div;
}

function scrollToActiveSong() {
    const activeItem = document.querySelector('.song-item.active');
    if (activeItem) {
        // Un pequeño retraso asegura que el DOM ya aplicó las clases CSS
        setTimeout(() => {
            activeItem.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'center' // ¡Esto es la magia que lo centra en el carrusel!
            });
        }, 50);
    }
}

let miniMaskInterval = null;
let currentMiniMaskIndex = 0;

function changeDynamicMask() {
    // Buscamos la imagen dentro del elemento 'active' de la playlist
    const activeImg = document.querySelector('.song-item.active .cover-song img');
    
    if (activeImg) {
        // 1. Iniciamos la animación de escala
        activeImg.classList.add('animate-mask');

        // 2. Justo a la mitad de la animación (400ms), cambiamos la imagen de la máscara
        setTimeout(() => {
            currentMaskIndex = (currentMaskIndex + 1) % maskFiles.length;
            const newMaskUrl = `url('${maskFiles[currentMaskIndex]}')`;
            
            // Forzamos el cambio usando setProperty para asegurar que el DOM lo tome
            activeImg.style.setProperty('-webkit-mask-image', newMaskUrl, 'important');
            activeImg.style.setProperty('mask-image', newMaskUrl, 'important');
        }, 300);

        // 3. Quitamos la clase al terminar para poder repetirla luego
        setTimeout(() => {
            activeImg.classList.remove('animate-mask');
        }, 600);
    }
}

function changeMiniDynamicMask() {
    const miniCover = document.getElementById('mini-cover');
    
    if (miniCover) {
        miniCover.classList.add('mini-animate-mask');

        setTimeout(() => {
            currentMiniMaskIndex = (currentMiniMaskIndex + 1) % maskFiles.length;
            const newMaskUrl = `url('${maskFiles[currentMiniMaskIndex]}')`;
            
            // Usamos setProperty con 'important' para vencer cualquier estilo bloqueante
            miniCover.style.setProperty('-webkit-mask-image', newMaskUrl, 'important');
            miniCover.style.setProperty('mask-image', newMaskUrl, 'important');
        }, 300); 

        setTimeout(() => {
            miniCover.classList.remove('mini-animate-mask');
        }, 600);
    }
}

function selectSong(index) {
    currentSongIndex = index;
    audio.src = songs[currentSongIndex].src;

    document.getElementById('artist-quote-prefix').innerText = `Y como dijo ${songs[currentSongIndex].artist}...`;
    document.getElementById('artist-image').src = songs[currentSongIndex].artistImg || 'default_artist.png';
    
    const root = document.documentElement;
    const songColors = songs[currentSongIndex].colors;

    if (songColors) {
        root.style.setProperty('--dyn-nav-bg', songColors.navBg);
        root.style.setProperty('--dyn-nav-text', songColors.navText);
        root.style.setProperty('--dyn-play-bg', songColors.playBg);
        root.style.setProperty('--dyn-play-text', songColors.playText);
        root.style.setProperty('--dyn-seek-track', songColors.seekTrack);
        root.style.setProperty('--dyn-seek-thumb', songColors.seekThumb);
        root.style.setProperty('--dyn-card-bg', songColors.cardBg);
    } else {
        root.style.setProperty('--dyn-nav-bg', 'rgba(255, 255, 255, 0.15)');
        root.style.setProperty('--dyn-nav-text', '#ffffff');
        root.style.setProperty('--dyn-play-bg', '#ceadd0');
        root.style.setProperty('--dyn-play-text', '#33213a');
        root.style.setProperty('--dyn-seek-track', 'rgba(255, 255, 255, 0.2)');
        root.style.setProperty('--dyn-seek-thumb', '#ceadd0');
        root.style.setProperty('--dyn-card-bg', 'rgba(255, 255, 255, 0.1)');
    }
    
    
    const brumaOverlay = document.getElementById('lottie-bruma-overlay');
    const layer2 = document.getElementById('bruma-layer-2');
    
    if (brumaOverlay && brumaAnim1) {
        if (currentSongIndex === songs.length - 1) {
            brumaOverlay.classList.add('bruma-activa');
            brumaAnim1.play();
            // Asegurarnos de que la capa 2 inicie apagada si la canción vuelve a empezar
            if(layer2) layer2.classList.remove('activa');
            if(brumaAnim2) brumaAnim2.pause();
        } else {
            brumaOverlay.classList.remove('bruma-activa');
            if(layer2) layer2.classList.remove('activa');
            
            setTimeout(() => {
                if (!brumaOverlay.classList.contains('bruma-activa')) {
                    if(brumaAnim1) brumaAnim1.pause();
                    if(brumaAnim2) brumaAnim2.pause();
                }
            }, 3000); 
        }
    }

    if ('mediaSession' in navigator) {
        const currentSong = songs[currentSongIndex];
        
        navigator.mediaSession.metadata = new MediaMetadata({
            title: currentSong.title,
            artist: currentSong.artist + '- Bruma',
            album: 'Bruma', 
            artwork: [
                
                { src: currentSong.cover, sizes: '512x512', type: 'image/jpeg' },
                { src: currentSong.cover, sizes: '192x192', type: 'image/jpeg' },
                { src: currentSong.cover, sizes: '256x256', type: 'image/jpeg' }
            ]
        });
    }
    
    const target = ambientModeActive ? 'ambient-dynamic-text' : 'typewriter-text';
    typeWriter(songs[currentSongIndex].phrase || "", target);
    
    loadPlaylist(); 
    playSong();
    scrollToActiveSong();
    updateMiniPlayerUI();
    updateVisualClimate(currentSongIndex);

    const isLastSong = songs[currentSongIndex]?.src === 'ser_parte.mp3' || currentSongIndex === songs.length - 1;
    if (isLastSong) {
        if (isLyricsMode) toggleLyricsMode();
        startBrumaGravity();
    } else {
        stopBrumaGravity();
    }
}


/* Alterna entre reproducción y pausa */
function togglePlay() {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
}

const FADE_TIME = 3;
let fadeInInterval = null;

function playSong() {
    if (!audio.src || audio.src === "") {
        audio.src = songs[currentSongIndex].src;
    }

    audio.volume = 0; 
    audio.play();

    clearInterval(fadeInInterval); 
    
    const stepMs = 50; 
    const volumeStep = 1 / ((FADE_TIME * 1000) / stepMs); 

    fadeInInterval = setInterval(() => {
        if (audio.volume + volumeStep < 1) {
            audio.volume += volumeStep; 
        } else {
            audio.volume = 1; 
            clearInterval(fadeInInterval); 
        }
    }, stepMs);
    
    document.getElementById('playIcon').textContent = "pause";
    addMagneticEffect(playBtn);

    if (typeof bgVideo !== 'undefined' && bgVideo) {
        bgVideo.classList.add('video-playing');
    }

    const staticImg = document.getElementById('static-cover-fallback');
    if (staticImg) {
        staticImg.classList.add('video-playing');
        if (isVideoHidden) staticImg.src = songs[currentSongIndex].cover;
    }

    // Intervalo de la máscara principal existente
    if (!maskInterval) {
        maskInterval = setInterval(changeDynamicMask, 2000);
    }

    // NUEVO: Intervalo para el mini-cover cada 3 segundos
    if (!miniMaskInterval) {
        miniMaskInterval = setInterval(changeMiniDynamicMask, 3000);
    }

    const waveElement = document.getElementById('trackWave');
    if (waveElement) waveElement.classList.add('wave-playing');

    const miniPlayIcon = document.getElementById('mini-play-icon');
    if (miniPlayIcon) miniPlayIcon.className = "ri-pause-fill";

    updateMiniPlayerUI();
}

function pauseSong() {
    audio.pause();
    document.getElementById('playIcon').textContent = "play_arrow";
    addMagneticEffect(playBtn);

    if (bgVideo) {
        bgVideo.classList.remove('video-playing');
    }

    // Limpieza de la máscara principal
    clearInterval(maskInterval);
    maskInterval = null;

    // NUEVO: Limpieza de la máscara del mini-cover
    clearInterval(miniMaskInterval);
    miniMaskInterval = null;

    const waveElement = document.getElementById('trackWave');
    if (waveElement) waveElement.classList.remove('wave-playing');

    updateMiniPlayerUI();
}

/**
 * Salta a la siguiente canción (Circular)
 */

function toggleGlobalVideo() {
    isVideoHidden = !isVideoHidden;
    const staticImg = document.getElementById('static-cover-fallback');
    const btnIcon = document.getElementById('global-video-btn').querySelector('.material-symbols-outlined');

    if (isVideoHidden) {
        staticImg.src = songs[currentSongIndex].cover;
        staticImg.classList.add('show-static');
        btnIcon.textContent = "videocam";
    } else {
        staticImg.classList.remove('show-static');
        btnIcon.textContent = "videocam_off";
    }
}

function toggleFavorite() {
    const currentSong = songs[currentSongIndex];
    if (favoriteSongs.includes(currentSong.title)) {
        favoriteSongs = favoriteSongs.filter(title => title !== currentSong.title);
    } else {
        favoriteSongs.push(currentSong.title);
    }
    localStorage.setItem('favoriteSongs', JSON.stringify(favoriteSongs));
    loadPlaylist();
    addMagneticEffect(document.getElementById('favBtn'));
}


function nextSong() {
    if (isShuffle) {
        let newIndex;
        // Evitamos que salga la misma canción dos veces seguidas
        do {
            newIndex = Math.floor(Math.random() * songs.length);
        } while (newIndex === currentSongIndex && songs.length > 1);
        currentSongIndex = newIndex;
    } else {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
    }
    selectSong(currentSongIndex);
}

/**
 * Salta a la canción anterior (Circular)
 */
function prevSong() {
    // Sumar songs.length evita que el resultado sea un número negativo
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    selectSong(currentSongIndex);
}

audio.removeEventListener('ended', nextSong);
audio.addEventListener('ended', () => {
    if (isRepeat) {
        audio.currentTime = 0;
        playSong();
    } else {
        nextSong();
    }
});

// Esperamos a que el HTML esté listo
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Referencias a los botones
    const playBtn = document.getElementById('playBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const shuffleBtn = document.getElementById('shuffleBtn');
    const repeatBtn = document.getElementById('repeatBtn');
    const favBtn = document.getElementById('favBtn');
    const songBtn = document.getElementById('SongBtn');
    const allButtons = document.querySelectorAll('button');

    document.getElementById('global-video-btn')?.addEventListener('click', toggleGlobalVideo);
    document.getElementById('nav-item-letra')?.addEventListener('click', toggleLyricsMode);
    document.getElementById('fab-item-letra')?.addEventListener('click', (e) => {
        toggleLyricsMode(e);
        
        document.querySelector('.fab-menu-container')?.classList.remove('open');
    });

    // 2. Asignar las funciones a los eventos de clic
    if (songBtn) {
        songBtn.addEventListener('click', () => {
            const currentLink = songs[currentSongIndex].link;
            if (currentLink) {
                window.open(currentLink, '_blank');
            }
            triggerPushEffect(songBtn); // También aplica empuje
        });
    }
    if (playBtn) {
        playBtn.addEventListener('click', togglePlay);
    }
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSong);
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSong);
    }

    if ('mediaSession' in navigator) {
        navigator.mediaSession.setActionHandler('play', () => {
            playSong();
        });
        
        navigator.mediaSession.setActionHandler('pause', () => {
            pauseSong();
        });
        
        navigator.mediaSession.setActionHandler('previoustrack', () => {
            prevSong();
        });
        
        navigator.mediaSession.setActionHandler('nexttrack', () => {
            nextSong();
        });
        
        // Opcional: Permitir adelantar/atrasar desde la barra de la notificación
        navigator.mediaSession.setActionHandler('seekto', (details) => {
            if (details.fastSeek && 'fastSeek' in audio) {
                audio.fastSeek(details.seekTime);
            } else {
                audio.currentTime = details.seekTime;
            }
            updateSeekBar();
        });
    }

    shuffleBtn.addEventListener('click', () => {
        isShuffle = !isShuffle;
        shuffleBtn.style.color = isShuffle ? "#709fde" : ""; 
        addMagneticEffect(shuffleBtn);
    });

    repeatBtn.addEventListener('click', () => {
        isRepeat = !isRepeat;
        repeatBtn.style.color = isRepeat ? "#709fde" : ""; 
        addMagneticEffect(repeatBtn);
    });

    favBtn.addEventListener('click', toggleFavorite);

    allButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            triggerPushEffect(btn);
            
            // Si quieres que también mantenga el efecto de escala que ya tenías:
            if (typeof addMagneticEffect === "function") {
                addMagneticEffect(btn);
            }
        });
    });

    // 3. Cargar la playlist inicial
    loadPlaylist();

    // INICIO AUTOMÁTICO:
    // Cargamos y reproducimos la primera canción inmediatamente

});

function addMagneticEffect(element) {
    element.classList.add('magnetic-effect');
    setTimeout(() => {
        element.classList.remove('magnetic-effect');
    }, 400); // Duración de la animación CSS
}



/* ------------------------------------------------------ Seek bar --------------------------------------------- */

const audio_sb = document.getElementById('mainAudio');
const seekSlider = document.getElementById('seekSlider');
const trackWave = document.getElementById('trackWave');
const currentTimeLabel = document.getElementById('currentTime');
const totalDurationLabel = document.getElementById('totalDuration');
const trackStraight = document.querySelector('.track-straight');

// Actualizar la barra mientras la canción suena
function updateSeekBar() {
    if (audio.duration) {
        const percentage = (audio.currentTime / audio.duration) * 100;
        seekSlider.value = percentage;
        trackWave.style.width = percentage + "%";
        
        trackStraight.style.left = percentage + "%";
        trackStraight.style.width = (100 - percentage) + "%";
        
        currentTimeLabel.innerText = formatTime(audio.currentTime);

        if (currentSongIndex === songs.length - 1) {
            const halfway = audio.duration / 2;
            const layer2 = document.getElementById('bruma-layer-2');
            
            if (layer2 && brumaAnim2) {
                // Si pasamos de la mitad y no está activa, activarla
                if (audio.currentTime >= halfway && !layer2.classList.contains('activa')) {
                    layer2.classList.add('activa');
                    brumaAnim2.play();
                } 
                // Si el usuario regresa la canción antes de la mitad, desactivarla
                else if (audio.currentTime < halfway && layer2.classList.contains('activa')) {
                    layer2.classList.remove('activa');
                    setTimeout(() => brumaAnim2.pause(), 4000); // Pausa tras el fade-out
                }
            }
        }

        const timeLeft = audio.duration - audio.currentTime; 
        if (timeLeft <= FADE_TIME) {
            const targetVolume = Math.max(0, timeLeft / FADE_TIME);
            if (audio.volume >= targetVolume) {
                audio.volume = targetVolume;
            }
        }
    }
}

// Asignamos la función al evento
audio.ontimeupdate = updateSeekBar;


// Cargar duración total cuando la canción esté lista
audio_sb.onloadedmetadata = () => {
    totalDurationLabel.innerText = formatTime(audio_sb.duration);
};

// Permitir al usuario mover la canción con la barra
seekSlider.oninput = () => {
    const percentage = seekSlider.value;
    const seekTo = audio.duration * (percentage / 100);
    audio.currentTime = seekTo;
    
    trackWave.style.width = percentage + "%";
    
    /* CÁLCULO CORREGIDO: Sin el + 10px */
    trackStraight.style.left = percentage + "%";
    trackStraight.style.width = (100 - percentage) + "%";

    clearInterval(fadeInInterval); 
    if (audio.duration - audio.currentTime > FADE_TIME) {
        audio.volume = 1;
    }
};


// Función para convertir segundos a formato 0:00
function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' + sec : sec}`;
}

function triggerPushEffect(element) {
    const prevSibling = element.previousElementSibling;
    const nextSibling = element.nextElementSibling;

    if (prevSibling) {
        prevSibling.classList.add('push-left');
        setTimeout(() => prevSibling.classList.remove('push-left'), 500);
    }

    if (nextSibling) {
        nextSibling.classList.add('push-right');
        setTimeout(() => nextSibling.classList.remove('push-right'), 500);
    }
}

function triggerVerticalPushEffect(element) {
    const prevSibling = element.previousElementSibling;
    const nextSibling = element.nextElementSibling;

    if (prevSibling) {
        prevSibling.classList.add('push-up');
        setTimeout(() => prevSibling.classList.remove('push-up'), 500);
    }

    if (nextSibling) {
        nextSibling.classList.add('push-down');
        setTimeout(() => nextSibling.classList.remove('push-down'), 500);
    }
}

/* --------------------------------------------------- Detras de camaras Animado ------------------------------------------------ */
const misFotos = [
    { url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiHVbluVfk3EzFTrxLAjsQ8UL7KSkVgHBJVb2ow0_PAA9jDHLR0KkzW-w6Zp1Dsdmtirvgpt0yFzsver7_O85OVi8FPekf7T6FZVF-7ExyyC0PF7pboe5gSvYFz4QACztj57MFTgph6UYrdxeF6gJtzGEddgcQmYpsOI2jAb8Y7sjMD5OHkNWMOTifAl7I/s2101/Gemini_Generated_Image_hd0kuwhd0kuwhd0k.png", phrase: "Todo lo que le *escribí* en el fondo del *mar*" },
    { url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjhvF_mr9O61Im6hMldXxun81RCoIi45FPE6XeNW2FYtVOZhD-Q67tg_akqWy5mp_2BnZ5pgrV4hstFVjLMElrElaKgaon3zCidkECJfBMMAKzWXb8CT5vl65eV-Sc5QjhQxYf_RSTr2_RN5EiSoL6LZkuqPL1K551f94Suvq6l9jXloRfQvOSzpozhqsY/s2164/Gemini_Generated_Image_u8xiu9u8xiu9u8xi.png", phrase: "Satélites en *busca* de una *señal*" },
    { url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg3JbfOn3ZZq5x_9-0sarl5aArtbMFFF38kPzIt7QbY7kIH83kXJzukwkEHaU4YSGfS5lxaN3PaOnXAsEj20ApCnN9u-UDRvujFTVjucQK13A04_2YbunhPussJVz_6hkC8b_wOOn2pIbJmx2Eqt7Hucrg7kY4lb0kq9o32WK0dZAFUYaz66xGR0nUQZHs/s1486/Gemini_Generated_Image_p9bmlwp9bmlwp9bm.png", phrase: "Esta es la *historia* de una vieja *canción*" },
    { url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh2koZqBVNyjqKnXi_zASbmf-7-7dC9QJ9XC31fni-1uT5FoJgvBuulVz3EPRFoagTKRITRhrF10ufNA2TBPq_JpxjAtKqNx0QWiUACbtIPi0AXUcKpGuR-X4RRNgg5g45UTmufl6DJZHqIHeuOtvrZQby3Za09wu13q9vvf3EMmj0Co-4ZcMuhW4_2FXw/s1647/Gemini_Generated_Image_4xpw0v4xpw0v4xpw.png", phrase: "Si me miras *titubear* es porque no encuentro palabras, *belleza de la naturaleza*" },
    { url: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjHgci7hy6d_YvObom1J2-eotJp1vsqBpxll_5QU_oSxLi8YV2-VatI4Ukf6R2GUwNUsgAm2TdqdXbQdb1Y3bH39CnWLifdR_TbznLeveAc7XIFdxS79AsdVeJWDpAYyfTZT4FAI0MPkeXCYFMSa3av98tSq9B1CMfbfzarP5W4mbNua7M5U7pdHfExnLE/s1356/c26b8d93-36c3-4328-a8f7-1d8d3494827e-1_all_23465~2.jpg", phrase: "*Mucha suerte*, cuando quieras, no dudes en visitarme - Visitantes"}
];

const maskData = [
    { file: 'mascara_cuadrado.png', color: 'rgba(112, 159, 222, 0.25)' }, // Azulado
    { file: 'mascara_pildora_version_dos.png', color: 'rgba(235, 152, 84, 0.25)' }, // Naranja
    { file: 'mask.png', color: 'rgba(153, 43, 50, 0.25)' }, // Rojizo
    { file: 'mask_shape_spiner.png', color: 'rgba(94, 201, 38, 0.25)' }, // Verdoso
    { file: 'mask_shape_triangle.png', color: 'rgba(128, 128, 128, 0.25)' } // Gris
];

let descTypewriterInterval; 
let currentAnimIndex = 0;
let mainCycleTimeout;

function typeWriterDescription(text) {
    const targetMain = document.getElementById('main-photo-desc');

    clearInterval(descTypewriterInterval); 
    if (targetMain) targetMain.innerHTML = ""; 

    const words = text.split(" ");
    let i = 0;

    descTypewriterInterval = setInterval(() => {
        if (i < words.length) {
            if (targetMain) {
                const spanMain = document.createElement('span');
                spanMain.className = 'desc-word';
                
                let wordText = words[i];
                
                wordText = wordText.replace(/\*(.*?)\*/g, '<span class="big-word">$1</span>');

                spanMain.innerHTML = wordText + "&nbsp;";
                targetMain.appendChild(spanMain);
            }
            i++;
        } else {
            clearInterval(descTypewriterInterval);
        }
    }, 250); 
}

function initDynamicShapeAnimation() {
    const dynamicImg = document.getElementById('dynamic-shape-img');
    const glassLoader = document.getElementById('glass-shape-loader');
    if (!dynamicImg || !glassLoader) return;

    // Arranca el ciclo principal
    runShapeCycle(dynamicImg, glassLoader);
}

function runShapeCycle() {
    const memoryWidget = document.getElementById('memory-widget');
    const widgetLoader = document.getElementById('widget-loader');
    const widgetContent = document.getElementById('widget-content');
    const dynamicImg = document.getElementById('dynamic-shape-img');
    const glassLoader = document.getElementById('glass-shape-loader');
    
    // FASE DE CARGA: Mostrar loader, ocultar contenido final
    if(memoryWidget) {
        memoryWidget.classList.remove('revealed');
        memoryWidget.style.backgroundColor = 'transparent';
    }
    
    // Mostramos el spinner
    if(widgetLoader) widgetLoader.classList.remove('hidden');
    
    // Ocultamos el contenido final
    if(widgetContent) {
        widgetContent.style.opacity = '0';
        widgetContent.style.visibility = 'hidden';
    }
    
    // Limpiamos el texto para que no haya salto visual
    const descTarget = document.getElementById('main-photo-desc');
    if (descTarget) {
        clearInterval(descTypewriterInterval);
        descTarget.innerText = "";
    }

    let maskCount = 0;
    let lastMaskUrl = '';
    let lastMaskColor = '';

    const changeMask = () => {
        const randomData = maskData[Math.floor(Math.random() * maskData.length)];
        lastMaskUrl = `url('${randomData.file}')`;
        lastMaskColor = randomData.color;
        
        if(glassLoader) {
            glassLoader.style.webkitMaskImage = lastMaskUrl;
            glassLoader.style.maskImage = lastMaskUrl;
        }
        maskCount++;
    };

    changeMask();

    const maskCycle = setInterval(() => {
        if (maskCount >= 5) { 
            clearInterval(maskCycle);
            
            // FASE DE REVELACIÓN
            currentAnimIndex = (currentAnimIndex + 1) % misFotos.length;
            
            // Asignar máscara e imagen final
            if (dynamicImg) {
                dynamicImg.style.webkitMaskImage = lastMaskUrl;
                dynamicImg.style.maskImage = lastMaskUrl;
                dynamicImg.src = misFotos[currentAnimIndex].url;
            }
            
            // Desvanecer el loader giratorio central
            if (widgetLoader) widgetLoader.classList.add('hidden');
            
            // Mostrar y colorear el widget final con el contenido estático
            if(memoryWidget) {
                memoryWidget.style.backgroundColor = lastMaskColor;
                memoryWidget.classList.add('revealed');
            }
            if(widgetContent) {
                widgetContent.style.opacity = '1';
                widgetContent.style.visibility = 'visible';
            }
            
            typeWriterDescription(misFotos[currentAnimIndex].phrase);
            
            mainCycleTimeout = setTimeout(() => {
                runShapeCycle();
            }, 6000); 
            
        } else {
            changeMask();
        }
    }, 1000); 
}

document.addEventListener('DOMContentLoaded', () => {
    initDynamicShapeAnimation();
});

/* --------------------------------------------------- Modo ambiente ---------------------------------------------------- */

let inactivityTime = 0;
let ambientModeActive = false;
const INACTIVITY_LIMIT = 30; // Segundos para activar
let pulseInterval; // Variable para controlar la animación automática

// Referencias al DOM
const ambientOverlay = document.getElementById('ambient-overlay');
const ambientWrapper = document.getElementById('ambient-carousel-wrapper');
const originalSlot = document.getElementById('original-carousel-slot');
const photoScrollElement = document.getElementById('photo-container'); // El carrusel en sí

// 1. Función que se ejecuta cada segundo para comprobar inactividad
setInterval(() => {
    inactivityTime++;
    if (inactivityTime >= INACTIVITY_LIMIT && !ambientModeActive) {
        activateAmbientMode();
    }
}, 1000); // Chequeo cada 1 segundo

// 2. Función para resetear el contador si hay actividad
function resetInactivityTimer() {
    inactivityTime = 0;
    if (ambientModeActive) {
        deactivateAmbientMode();
    }
    document.querySelector('.fab-menu-container')?.classList.remove('open');
}

// Eventos que cuentan como "actividad" del usuario
document.addEventListener('mousemove', resetInactivityTimer);
document.addEventListener('keypress', resetInactivityTimer);
document.addEventListener('click', resetInactivityTimer);
document.addEventListener('scroll', resetInactivityTimer);
document.addEventListener('touchstart', resetInactivityTimer); // Para móviles

// 3. Activar el modo ambiente
function activateAmbientMode() {
    ambientModeActive = true;
    const memoryWidget = document.getElementById('memory-widget'); 
    
    if (memoryWidget && ambientWrapper) {
        ambientWrapper.appendChild(memoryWidget);
        memoryWidget.style.transform = 'scale(1.1)';
    }
    ambientOverlay.classList.add('active');
    
    document.getElementById('typewriter-text').innerHTML = "";
    const currentPhrase = songs[currentSongIndex].phrase || "";
    typeWriter(currentPhrase, 'ambient-dynamic-text');
}


// 4. Desactivar el modo ambiente
function deactivateAmbientMode() {
    ambientModeActive = false;
    ambientOverlay.classList.remove('active');
    
    const memoryWidget = document.getElementById('memory-widget');

    setTimeout(() => {
        if (memoryWidget && originalSlot) {
            originalSlot.appendChild(memoryWidget);
            memoryWidget.style.transform = 'scale(1)'; // Restaurar escala
        }

        document.getElementById('ambient-dynamic-text').innerHTML = "";
        const currentPhrase = songs[currentSongIndex].phrase || "";
        typeWriter(currentPhrase, 'typewriter-text');
    }, 800); 
}

function initAmbientLotties() {
    // Array con los IDs de los contenedores que creamos en el HTML
    const lottieContainers = [
        'lottie-satelite-1',
        'lottie-satelite-2',
        'lottie-satelite-3'
    ];

    lottieContainers.forEach(id => {
        const container = document.getElementById(id);
        if (container) {
            lottie.loadAnimation({
                container: container, 
                renderer: 'svg',      
                loop: true,           
                autoplay: true,       
                path: 'satelite.json' 
            });
        }
    });
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    initAmbientLotties();
    initBrumaLottie();
});

/* ---------------------------------------------------------------- Efecto gradiente --------------------------------------------- */

window.addEventListener('scroll', () => {
    // Si el scroll vertical es mayor a 20px, añadimos la clase
    if (window.scrollY > 20) {
        document.body.classList.add('is-scrolled');
    } else {
        document.body.classList.remove('is-scrolled');
    }
});



/* ================= LÓGICA DE ANIMACIÓN AUTOMÁTICA (PULSE) ================= */

function startAutomaticPulsing() {
    const photos = document.querySelectorAll('.user-photo');
    if (photos.length === 0) return;

    let currentIndex = 0;

    // Función que activa una imagen y desactiva la anterior
    const pulseNextImage = () => {
        // Limpiar clase de todas primero por seguridad
        photos.forEach(img => img.classList.remove('auto-pulse'));

        // Activar la imagen actual
        photos[currentIndex].classList.add('auto-pulse');

        // Calcular el siguiente índice (circular)
        currentIndex = (currentIndex + 1) % photos.length;
    };

    // Ejecutar inmediatamente la primera vez
    pulseNextImage();

    // Establecer el intervalo para que cambie cada 2.5 segundos
    // (Un poco más que la duración de la transición CSS de la imagen)
    pulseInterval = setInterval(pulseNextImage, 2500); 
}

function stopAutomaticPulsing() {
    // Detener el intervalo
    clearInterval(pulseInterval);
    
    // Limpiar la clase 'auto-pulse' de todas las imágenes para que vuelvan a su estado normal
    const photos = document.querySelectorAll('.user-photo');
    photos.forEach(img => img.classList.remove('auto-pulse'));
}

//---------------------------------------------------- Footer ------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const footerText = document.querySelector('.footer-copy .lang');

    if (footerText) {
        // Guardamos el texto original para poder volver a él después
        const textoOriginal = footerText.innerText;
        // Obtenemos la frase alternativa del atributo data-en
        const textoAlternativo = footerText.getAttribute('data-en');

        // Evento: Cuando el mouse entra
        footerText.addEventListener('mouseenter', () => {
            footerText.innerText = textoAlternativo;
        });

        // Evento: Cuando el mouse sale
        footerText.addEventListener('mouseleave', () => {
            footerText.innerText = textoOriginal;
        });
    }
});

/* ---------------------------------------------------- Switch (Píldoras de Tema Multiplataforma) ------------------------------------------------ */

function enableDarkMode() {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    document.body.classList.add('alt-theme');
    updateThemeColor();
    applyCurrentThemeColors();
    if (typeof refreshClimateTheme === 'function') refreshClimateTheme();
}

function enableLightMode() {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
    document.body.classList.remove('alt-theme');
    updateThemeColor();
    applyCurrentThemeColors();
    if (typeof refreshClimateTheme === 'function') refreshClimateTheme();
}

function saveUserPreference(isDarkMode) {
    localStorage.setItem('isDarkMode', isDarkMode);
}

function loadUserPreference() {
    return localStorage.getItem('isDarkMode') === 'true';
}

function applySystemPreference() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        enableDarkMode();
    } else {
        enableLightMode();
    }
}

window.matchMedia('(prefers-color-scheme: dark)').addListener(e => {
    if (loadUserPreference() === null) { 
        const isDark = e.matches;
        if (isDark) enableDarkMode(); else enableLightMode();
        updateThemeIcons(isDark);
    }
});

// ACTUALIZA TODOS LOS ICONOS AUTOMÁTICAMENTE (MÓVIL Y DESKTOP)
function updateThemeIcons(isDark) {
    const themeIcons = document.querySelectorAll(".theme-icon");
    themeIcons.forEach(icon => {
        if (isDark) {
            icon.className = "theme-icon ri-moon-clear-fill"; // Cambia a Luna
            icon.style.transform = "rotate(360deg)";         // Efecto de giro
        } else {
            icon.className = "theme-icon ri-sun-fill";        // Cambia a Sol
            icon.style.transform = "rotate(0deg)";
        }
    });
}

// ESCUCHA EL CLIC EN CUALQUIERA DE LAS DOS PÍLDORAS
function setupThemeButtons() {
    const themeButtons = document.querySelectorAll(".theme-toggle-trigger");

    themeButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const isDark = document.body.classList.contains('dark-mode');
            
            if (isDark) {
                enableLightMode();
                saveUserPreference(false);
                updateThemeIcons(false);
            } else {
                enableDarkMode();
                saveUserPreference(true);
                updateThemeIcons(true);
            }

            if (typeof updatePDFThumbnails === "function") {
                updatePDFThumbnails();
            }
        });
    });
}

function initializeMode() {
    const userPreference = loadUserPreference();

    if (userPreference !== null) {
        if (userPreference) {
            enableDarkMode();
            updateThemeIcons(true);
        } else {
            enableLightMode();
            updateThemeIcons(false);
        }
    } else {
        applySystemPreference();
        const isDarkSystem = document.body.classList.contains('dark-mode');
        updateThemeIcons(isDarkSystem);
    }
    
    setupThemeButtons();
}

document.addEventListener('DOMContentLoaded', () => {
    initializeMode();
});

function updateThemeColor() {
    const statusBarColor = getComputedStyle(document.body)
        .getPropertyValue('--status-bar-color')
        .trim();

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    
    if (metaThemeColor && statusBarColor) {
        metaThemeColor.setAttribute('content', statusBarColor);
    }
}

/* --------------------------------------------------- Galería Estilo Video (Con Efecto Cápsula) ---------------------------------------------------- */
const videoGalleryData = [
    { 
        url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgfV_mXKwnmu385otixx-RtO_ubELlox-QrM7k9ZsKr8c44061JHKqJv-BOyv9rCLgBtLPwxFj7zFwx7TqtEuQvCZWpWS4Wq5tnq42DM9ci4ipMWvn3WZH4ysOR-x9SE1k9orKZriJDExJkrKRUSnZHO24pW3kqLVmA-NyEjdpgE7HYGz1pHOIv5w5S4Ak/s1195/1780887784539.png', 
        title: 'Cosas que dije/ no dije estuvieron mal...', 
        subtitle: 'Cariño te he buscado, buscame otra vez' 
    },
    { 
        url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjGCEQlZOVVOJChVxF3BS6KVYBPMxvbXad6JxUP_lYUKY-_JBR52DW0kMRwtGkQd6AfOdT34y4fSzf2DjWSSMYVYve7soGwTMFDWfeQAdLtJO7UxskYbuuVZIL2r0dpqeUD74iNfjTBdSp46L71n9BwnRNkrh9OVkM0bfh2bP88MvCdwKoOh4ujey325Dw/s4624/PXL_20260530_022717262.NIGHT.jpg', 
        title: 'No creo que entiendas el "quiza" que yo siento...', 
        subtitle: 'Y duele añorar lo que ya no esta' 
    },
    { 
        url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhcTmanC-9wHbUyTc1z8cwJy1eBnBPyytFEbjc_4hepkTXnbIWITDPm24XTvZF62Snm_IFBprLq7ebkdzw6zSrZJ_ZJe7GW7mtIo0eIry8QORmOWzaEe7wN8HLEwREOamNj8VD8MoufJDfb1Nv_l2iwHpgYKqKpnzW9c2KrIiM497Wy5WnJaGIcBhAmzTk/s4080/PXL_20260602_220748383.jpg', 
        title: 'Escuche que al querer hay que saber soltar…', 
        subtitle: 'Me encabrona termino siendo verdad y aún asi sonrio al recordar' 
    },
    { 
        url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhK6mj6FpuiOkwbv_ogsAewtMaEVcivdxHE3cEY8FjoaYuzcYSUguvHOSrMVrc1rPjE2lIVsOVjzyIa2jW2tMrOKzbQ4L8F7IGkCxml4CcJoKnCAcJ4Y3udUgP7MT6-oRFfrBWslGZbK1LRXEL6GxHxYre3E-5I1GzdyZDeM8gBUqE1bP1idla0XACRvmw/s4032/PXL_20250616_201528824.jpg', 
        title: 'Que bonito fue ver tus ojitos, compartir...', 
        subtitle: 'El tiempo no fue en vano' 
    },
    { 
        url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh7sp07TbCqOAjVqGOYmFhu5TYUwpHp2snFuOcQhLqy2UYMkk2u-LmHOfEvtkDp1xgxU8HJ48RlgqWFI21SpmvmTzpzwyDZf_roY9V1NhsDhsqB_n9BFTcUGqG6qbVtHs6izWqAyoc4URabp0qNiRaHceSoEuQ17xyrNYm8ip72nHkfgRZnNxof2GKyYvg/s4624/PXL_20260213_185630350.MP.jpg', 
        title: 'A veces tan triste, a veces tan libre...', 
        subtitle: '¿Es el sol o es la luna?' 
    },
    { 
        url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjtLwVsbKm7z998cnJCClTmecamKTOC9CdqwzpxH275Dy8VXuyz_Spu_kxqdpTZ9NrEhQ6js19S1STHLKJo8dMBM2pt_rGWfqxFTMT0UVVoQn_EVGik9q3tIeClhbI22FWNHYWAckleNWwvKfSly4X-9TARVvn-tODWBq0DhFp9vA3Gp3c5CAxAwxBcu_s/s1350/IMG_01072025_1256.webp', 
        title: 'Quisiera fuera mentira Y de chingaso despertar ...', 
        subtitle: 'Un día más, una vez más' 
    },
    { 
        url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgit4CQR8jSEyuU7IYjVbiV5-ycpPDjvilwHfiZO-ZTMzSUk9kx8qhSyeIfGH8yzDn6IhB19oxYG7tOSBwdoQk3n4407HCj6vSUDbJPkdq5DMvYdwn5dULnZpmgk1LPZtS4TaJEDFv1dBcRTr4O01Fl1VviE6KLQAwrEHzf-kP_8URxJxFltD0HuwUb9bE/s4032/PXL_20250529_215057923.jpg', 
        title: 'Solo por que te quiero, solo porque es así...', 
        subtitle: 'Se que no me perteneces, pero lo siento asi' 
    },
    { 
        url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhGyPY66R38HuzRa0en-5RrtzYlhpqqvB6x3SkWwceav7us3hWOJ4BHIJLAs96ltHZDSkrUmFjMwZBDC5m6WSxWqt7auwsZ3g7uLDMMGfyfoTd_tp1fP5dfOla33AKyEjH5ZY6AZvq234hZiJG6c74Llwgc-kOz4HvMDQSbl7qfBUOEybTvV3ffEjZBGxk/s4624/PXL_20251212_165552598.jpg', 
        title: 'Silencioso y lunar...', 
        subtitle: 'Me hipnotizaste como Obsidiana' 
    },
    { 
        url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjrRJ-BmCIOvDgd-T02_GJET4v5DLtE5QcqDrKOgUwfzb31765FT5CNYn3RdD4DwLwta8fcAs8-SYOLfoTSYKEDs5Paizbs6xJhXAkxGzQthscdpKB72F1bXyuKRqNs_B0CzEgk0XnSkieFNolcwh5t9P5AAJx0PWb8wtCFsJnfzNokUa_pGPKkftwfqW4/s4624/PXL_20260108_171245714.jpg', 
        title: 'Etapa magic box que termina aquí...', 
        subtitle: 'Para dar comienzo a algo más y seguir' 
    },
    { 
        url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhX-NPWMhAPcRHOXmohPrkH0q70FUO7arB9gdceQ5mBB7yfpxkJRlZm1w9DXbI1R0ts-jck8KEslJdvBja-cfpkR1meej_ZBtju72a1kRuRz5ykzWYUFxgsPoLjihtUSsCyZ0OjAU37f81IyACBn_AnNQSwa9Jam9_DFRoBWETacThkfASjOFHHgVGg3f4/s4624/PXL_20260115_161055036.jpg', 
        title: 'Queda un anhelo esporadico...', 
        subtitle: 'Para descubrirte de forma más real futuro' 
    },
    { 
        url: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgvoVrxXywUtruU4nBXnJX7KRn2MTNO-WKGOZZAmIWHPneL__PWewjw-Rxjo5kYBego2RVHZbMfK6MzXcVCwDiB2WIDp9xbeZG1t_bdolHbSN5suYz2KUpRBMYHW-hPdnk0PFiiVomEADpVUPeDyPRFPJPx8h-3x8oQuNeADXgLSJa54SAmMAzQTbQ9TmI/s3878/PXL_20260411_183230387~3%20(1).jpg', 
        title: 'Esperanza de un día conocerte y entenderte desde un mejor lugar...', 
        subtitle: '...'
    }
];

function buildHorizontalGallery() {
    const container = document.getElementById('gp-gallery-container');
    const dotsContainer = document.getElementById('gp-dots-container');
    if (!container || !dotsContainer) return;

    container.innerHTML = '';
    dotsContainer.innerHTML = ''; // Limpiamos el contenedor de puntos

    videoGalleryData.forEach((item, index) => {
        // Crear las tarjetas de la galería
        const card = document.createElement('div');
        card.classList.add('gp-card');
        if(index === 0) card.classList.add('active-card');

        card.innerHTML = `
            <img src="${item.url}" alt="${item.title}">
            <div class="gp-info">
                <p class="gp-title">${item.title}</p>
                <p class="gp-subtitle">${item.subtitle}</p>
            </div>
        `;
        container.appendChild(card);

        // Crear los puntos para el contador visual
        const dot = document.createElement('div');
        dot.classList.add('gp-dot');
        if (index === 0) dot.classList.add('active'); // El primero inicia activo
        dotsContainer.appendChild(dot);
    });

    initGalleryScrollEffects(container);
}

function initGalleryScrollEffects(container) {
    const cards = container.querySelectorAll('.gp-card');
    const dots = document.querySelectorAll('.gp-dot');
    
    // Calcula qué tarjeta está más cerca del centro y actualiza su punto correspondiente
    function updateCenterCard() {
        const containerRect = container.getBoundingClientRect();
        const containerCenter = containerRect.left + containerRect.width / 2;

        let closestCard = null;
        let closestDistance = Infinity;

        // Formas dinámicas que rotarán en el punto activo
        const dynamicMasks = [
            'mascara_cuadrado.png',
            'mask_shape_triangle.png',
            'mascara_pildora_version_dos.png',
            'mask_sol.png',
            'mask_shape_spiner.png'
        ];

        // 1. Identificar la tarjeta más centrada
        cards.forEach((card) => {
            const cardRect = card.getBoundingClientRect();
            const cardCenter = cardRect.left + cardRect.width / 2;
            const distance = Math.abs(containerCenter - cardCenter);

            if (distance < closestDistance) {
                closestDistance = distance;
                closestCard = card;
            }
        });

        // 2. Obtener el índice de la tarjeta activa
        const cardsArray = Array.from(cards);
        const activeIndex = cardsArray.indexOf(closestCard);

        // 3. Aplicar clases y máscaras según la posición relativa al elemento activo
        cardsArray.forEach((card, index) => {
            const dot = dots[index];

            if (index === activeIndex) {
                // ESTADO ACTIVO: Asignamos la máscara dinámica
                card.classList.add('active-card');
                dot.classList.add('active');
                dot.classList.remove('visited');
                
                const maskUrl = `url('${dynamicMasks[index % dynamicMasks.length]}')`;
                dot.style.webkitMaskImage = maskUrl;
                dot.style.maskImage = maskUrl;
                
            } else if (index < activeIndex) {
                // ESTADO VISITADO: Las tarjetas que quedaron a la izquierda
                card.classList.remove('active-card');
                dot.classList.remove('active');
                dot.classList.add('visited');
                
                // Removemos cualquier máscara para que vuelva a ser un círculo
                dot.style.webkitMaskImage = 'none';
                dot.style.maskImage = 'none';
                
            } else {
                // ESTADO FUTURO (No visitado): Las tarjetas a la derecha
                card.classList.remove('active-card');
                dot.classList.remove('active');
                dot.classList.remove('visited');
                
                // Removemos la máscara para que sea un aro hueco
                dot.style.webkitMaskImage = 'none';
                dot.style.maskImage = 'none';
            }
        });
    }

    let isScrolling;
    container.addEventListener('scroll', () => {
        window.cancelAnimationFrame(isScrolling);
        isScrolling = window.requestAnimationFrame(updateCenterCard);
    });

    // --- LÓGICA DE NAVEGACIÓN MANUAL CON BOTONES ---
    const prevBtn = document.getElementById('gp-prev-btn');
    const nextBtn = document.getElementById('gp-next-btn');

    function scrollToCard(index) {
        const cardsArray = Array.from(cards);
        if (index < 0 || index >= cardsArray.length) return; 
        
        const targetCard = cardsArray[index];
        const scrollPosition = targetCard.offsetLeft - (container.clientWidth / 2) + (targetCard.clientWidth / 2);

        container.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const activeCard = container.querySelector('.gp-card.active-card');
            const cardsArray = Array.from(cards);
            let currentIndex = cardsArray.indexOf(activeCard);
            
            // Lógica circular: si está en la primera, salta a la última
            let prevIndex = currentIndex - 1;
            if (prevIndex < 0) prevIndex = cardsArray.length - 1; 
            
            scrollToCard(prevIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const activeCard = container.querySelector('.gp-card.active-card');
            const cardsArray = Array.from(cards);
            let currentIndex = cardsArray.indexOf(activeCard);
            
            // Lógica circular: si está en la última, salta a la primera
            let nextIndex = currentIndex + 1;
            if (nextIndex >= cardsArray.length) nextIndex = 0;
            
            scrollToCard(nextIndex);
        });
    }
}

// Ejecutar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', buildHorizontalGallery);

/* ---------------------------------------------------- Mini Reproductor Dinámico (Observer) ------------------------------------------------ */

function updateMiniPlayerUI() {
    const song = songs[currentSongIndex];
    if (!song) return;
    
    const cover = document.getElementById('mini-cover');
    const title = document.getElementById('mini-title');
    const artist = document.getElementById('mini-artist');
    const miniPlayIcon = document.getElementById('mini-play-icon');
    
    if(cover) cover.src = song.cover;
    if(title) title.innerText = song.title;
    if(artist) artist.innerText = song.artist;

    if(miniPlayIcon) {
        if (audio.paused) {
            miniPlayIcon.className = "ri-play-fill";
        } else {
            miniPlayIcon.className = "ri-pause-fill";
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const glassPanel = document.querySelector('.glass-panel'); // Tu reproductor principal
    const mainNavList = document.getElementById('main-nav-list');
    const miniPlayerNav = document.getElementById('mini-player-nav');
    
    // ✨ Nuevas referencias para los contenedores del menú (Desktop y Móvil)
    const headerMenu = document.getElementById('header-menu');
    const mobileNavMenu = document.getElementById('nav-menu');
    
    // 1. Observer: Vigila si el panel principal está visible
    if (glassPanel && mainNavList && miniPlayerNav) {
    const observer = new IntersectionObserver((entries) => {
        if (gravityState.active) return;
        entries.forEach(entry => {
            
            const navLetra = document.getElementById('nav-item-letra');
            const fabLetra = document.getElementById('fab-item-letra');

            // Muestra el menú normal si el usuario está arriba (viendo el reproductor gigante)
            if (entry.isIntersecting) {
                mainNavList.style.display = 'flex';
                miniPlayerNav.style.display = 'none';
                
                // Desactivamos el efecto de fondo dinámico
                if (headerMenu) headerMenu.classList.remove('player-active-nav');
                if (mobileNavMenu) mobileNavMenu.classList.remove('player-active-nav');
                
                if (navLetra) navLetra.style.display = 'block';
                if (fabLetra) fabLetra.style.display = 'flex';
            } 
            // Muestra el mini reproductor cuando el usuario hace scroll hacia ABAJO
            else {
                mainNavList.style.display = 'none';
                miniPlayerNav.style.display = 'flex';
                updateMiniPlayerUI(); 
                
                // Activamos el cristal esmerilado animado con el color de la canción
                if (headerMenu) headerMenu.classList.add('player-active-nav');
                if (mobileNavMenu) mobileNavMenu.classList.add('player-active-nav');
                
                if (navLetra) navLetra.style.display = 'none';
                if (fabLetra) fabLetra.style.display = 'none';
                if (isLyricsMode) toggleLyricsMode(); 
            }
        });
    }, {
        threshold: 0.1 
    });
    
    observer.observe(glassPanel);
    }

    // 2. Conectar los botones del mini reproductor
    const miniPlayBtn = document.getElementById('mini-play-btn');
    const miniNextBtn = document.getElementById('mini-next-btn');

    if (miniPlayBtn) miniPlayBtn.addEventListener('click', togglePlay);
    if (miniNextBtn) miniNextBtn.addEventListener('click', nextSong);
    
    // 3. Cerrar el menú FAB cuando el usuario selecciona un capítulo
    const fabLinks = document.querySelectorAll('.nav-fab-link');
    const fabContainer = document.querySelector('.fab-menu-container');
    
    fabLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(fabContainer) fabContainer.classList.remove('open');
        });
    });
});
/* --------------------------------------------------------------- Deteccion Safari --------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    
    if (isSafari) {
        document.body.classList.add('is-safari');
    }
});

/* --------------------------------------------------------------- Google Gravity (Final Bruma) --------------------------------------------------- */

const GRAVITY_SELECTORS = [
    '.header-menu .logo',
    '.header-menu .nav__item',
    '.header-menu .mini-player-nav',
    '.header-menu .action-btn',
    '.fab-btn.spotify-fab',
    '.desktop-theme-fab',
    '.profile-chapter-title',
    '.shape-underlay',
    '#main-avatar',
    '#avatar-controls',
    '.profile-description',
    '.quote-container',
    '#artist-image',
    '.seekbar-container.new-seekbar',
    '.sub-controls-new > button',
    '.main-controls-new > button',
    '.now-playing-header',
    '.video-container-new',
    '.global-toggles',
    '.banner-wrapper',
    '#asymmetric-grid .gallery-item',
    '.astronaut-img-container',
    '.astronaut-text-container p',
    '.eye-pill-img',
    '.gp-card',
    '.gp-dots-container',
    '#gp-prev-btn',
    '#gp-next-btn',
    '.cap3-grid .text-block',
    '.cap3-grid .center-pill',
    '#memory-widget',
    '.footer-logo',
    '.footer-copy'
];

const GRAVITY_CONTAINER_SELECTORS = [
    '.header-menu',
    '.nav__menu',
    '.avatar-display',
    '.glass-panel',
    '.left-col-new',
    '.top-left-card',
    '.bottom-left-card',
    '.right-col-new',
    '.gallery-container',
    '.astronaut-showcase',
    '.gp-gallery-wrapper',
    '.gp-scroll-container',
    '.Capitulo03',
    '.cap3-grid',
    '.footer'
];

const GRAVITY_FADE_BG_SELECTORS = [
    '#dynamic-cover',
    '.video-blur-container'
];

const MAX_GRAVITY_BODIES = 32;

const gravityState = {
    active: false,
    useMatter: false,
    engine: null,
    boundaries: [],
    items: [],
    pendingItems: [],
    dissolvedContainers: [],
    fadedBackgrounds: [],
    playlistEl: null,
    playlistOriginalStyle: '',
    playlistPlaceholder: null,
    rafId: null,
    lastTime: 0,
    dragConstraint: null,
    draggedItem: null,
    dragStartPos: null,
    dragLastPos: null,
    dragMoved: false,
    blockNextClick: false,
    handlers: null
};

function isElementVisibleForGravity(el, rect) {
    if (!el || !rect) return false;
    if (rect.width < 4 || rect.height < 4) return false;
    if (el.closest('#playlist, #welcome-overlay, #ambient-overlay, #full-screen, #lottie-bruma-overlay')) {
        return false;
    }

    let current = el;
    while (current && current !== document.body) {
        const style = getComputedStyle(current);
        if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) {
            return false;
        }
        current = current.parentElement;
    }
    return true;
}

function createGravityPlaceholder(el, rect) {
    const computed = getComputedStyle(el);
    if (computed.position === 'fixed' || computed.position === 'absolute') {
        return null;
    }

    const placeholder = document.createElement('div');
    placeholder.className = 'gravity-placeholder';
    placeholder.style.width = `${rect.width}px`;
    placeholder.style.height = `${rect.height}px`;
    placeholder.style.margin = computed.margin;
    placeholder.style.flex = computed.flex;
    placeholder.style.flexShrink = '0';
    placeholder.style.gridColumn = computed.gridColumn;
    placeholder.style.gridRow = computed.gridRow;
    placeholder.style.alignSelf = computed.alignSelf;
    placeholder.style.justifySelf = computed.justifySelf;
    placeholder.style.visibility = 'hidden';
    placeholder.style.pointerEvents = 'none';
    placeholder.style.boxSizing = 'border-box';

    if (el.parentNode) {
        el.parentNode.insertBefore(placeholder, el);
    }
    return placeholder;
}

function rebuildMatterBoundaries() {
    if (!gravityState.useMatter || !gravityState.engine || !window.Matter) return;
    const { Bodies, Composite } = window.Matter;

    if (gravityState.boundaries.length > 0) {
        Composite.remove(gravityState.engine.world, gravityState.boundaries);
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const wallThickness = 120;
    const opts = {
        isStatic: true,
        restitution: 0.4,
        friction: 0.6
    };

    const floor = Bodies.rectangle(vw / 2, vh + wallThickness / 2, vw + wallThickness * 2, wallThickness, opts);
    const leftWall = Bodies.rectangle(-wallThickness / 2, vh / 2, wallThickness, vh * 4, opts);
    const rightWall = Bodies.rectangle(vw + wallThickness / 2, vh / 2, wallThickness, vh * 4, opts);

    gravityState.boundaries = [floor, leftWall, rightWall];
    Composite.add(gravityState.engine.world, gravityState.boundaries);
}

function removeOldestGravityBody() {
    if (gravityState.items.length === 0) return;
    const oldest = gravityState.items.shift();
    if (!oldest) return;

    if (gravityState.useMatter && gravityState.engine && window.Matter && oldest.body) {
        window.Matter.Composite.remove(gravityState.engine.world, oldest.body);
    }

    oldest.el.classList.remove('gravity-falling-item', 'gravity-dragging');
    oldest.el.style.cssText = oldest.originalStyle;
    if (oldest.placeholder && oldest.placeholder.parentNode) {
        oldest.placeholder.parentNode.removeChild(oldest.placeholder);
    }
}

function spawnGravityBody(el, rect) {
    if (gravityState.items.length >= MAX_GRAVITY_BODIES) {
        removeOldestGravityBody();
    }

    const originalStyle = el.style.cssText;
    const placeholder = createGravityPlaceholder(el, rect);

    el.classList.add('gravity-falling-item');
    el.style.position = 'fixed';
    el.style.left = '0px';
    el.style.top = '0px';
    el.style.right = 'auto';
    el.style.bottom = 'auto';
    el.style.margin = '0px';
    el.style.width = `${rect.width}px`;
    el.style.height = `${rect.height}px`;
    el.style.boxSizing = 'border-box';
    el.style.transformOrigin = 'center center';
    el.style.willChange = 'transform';
    el.style.transform = `translate3d(${rect.left}px, ${rect.top}px, 0) rotate(0rad)`;

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const isCircular = (
        el.classList.contains('btn-nav-3d') ||
        el.classList.contains('spotify-fab') ||
        el.classList.contains('desktop-theme-fab') ||
        el.classList.contains('desc-profile-img')
    ) && Math.abs(rect.width - rect.height) < 14;

    let body = null;
    if (gravityState.useMatter && window.Matter) {
        const { Bodies, Body, Composite } = window.Matter;
        const bodyOpts = {
            restitution: 0.35,
            friction: 0.45,
            frictionAir: 0.008,
            density: 0.002
        };

        if (isCircular) {
            body = Bodies.circle(cx, cy, rect.width / 2, bodyOpts);
        } else {
            const radius = Math.min(8, rect.width * 0.15, rect.height * 0.15);
            if (radius >= 2) {
                bodyOpts.chamfer = { radius };
            }
            body = Bodies.rectangle(cx, cy, rect.width, rect.height, bodyOpts);
        }

        Body.setVelocity(body, {
            x: (Math.random() - 0.5) * 1.8,
            y: Math.random() * 0.5
        });
        Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.035);
        Composite.add(gravityState.engine.world, body);
    } else {
        body = {
            x: cx,
            y: cy,
            vx: (Math.random() - 0.5) * 120,
            vy: Math.random() * 40,
            angle: 0,
            va: (Math.random() - 0.5) * 1.6,
            w: rect.width,
            h: rect.height
        };
    }

    const item = {
        el,
        rect,
        width: rect.width,
        height: rect.height,
        originalStyle,
        placeholder,
        body
    };
    gravityState.items.push(item);
    return item;
}

function stepFallbackPhysics(dtSec) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const gravityAccel = 1600;
    const items = gravityState.items;

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const b = item.body;
        if (gravityState.draggedItem === item) continue;

        b.vy += gravityAccel * dtSec;
        b.vx *= 0.995;
        b.va *= 0.985;

        b.x += b.vx * dtSec;
        b.y += b.vy * dtSec;
        b.angle += b.va * dtSec;

        const halfW = b.w / 2;
        const halfH = b.h / 2;

        if (b.y + halfH > vh) {
            b.y = vh - halfH;
            b.vy = -b.vy * 0.35;
            if (Math.abs(b.vy) < 35) b.vy = 0;
            b.vx *= 0.85;
            b.va *= 0.85;
        }
        if (b.x - halfW < 0) {
            b.x = halfW;
            b.vx = Math.abs(b.vx) * 0.4;
        } else if (b.x + halfW > vw) {
            b.x = vw - halfW;
            b.vx = -Math.abs(b.vx) * 0.4;
        }
    }

    for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
            const a = items[i].body;
            const b = items[j].body;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const overlapX = (a.w + b.w) / 2 - Math.abs(dx);
            const overlapY = (a.h + b.h) / 2 - Math.abs(dy);

            if (overlapX > 0 && overlapY > 0) {
                if (overlapX < overlapY) {
                    const sign = dx < 0 ? -1 : 1;
                    a.x -= sign * overlapX * 0.5;
                    b.x += sign * overlapX * 0.5;
                    const avgVx = (a.vx + b.vx) * 0.5;
                    a.vx = avgVx - sign * 25;
                    b.vx = avgVx + sign * 25;
                } else {
                    const sign = dy < 0 ? -1 : 1;
                    a.y -= sign * overlapY * 0.5;
                    b.y += sign * overlapY * 0.5;
                    const avgVy = (a.vy + b.vy) * 0.5;
                    a.vy = avgVy - sign * 15;
                    b.vy = avgVy + sign * 15;
                    a.va += (Math.random() - 0.5) * 0.15;
                    b.va += (Math.random() - 0.5) * 0.15;
                }
            }
        }
    }
}

function renderGravityFrame(now) {
    if (!gravityState.active) return;

    const dtMs = Math.min(now - (gravityState.lastTime || now), 32);
    gravityState.lastTime = now;

    if (gravityState.useMatter && gravityState.engine && window.Matter) {
        if (Math.abs(climateState.windX) > 0.15 || Math.abs(climateState.windY) > 0.15) {
            for (let i = 0; i < gravityState.items.length; i++) {
                const item = gravityState.items[i];
                if (gravityState.draggedItem === item || !item.body) continue;
                const b = item.body;
                window.Matter.Body.applyForce(b, b.position, {
                    x: climateState.windX * b.mass * 0.00018,
                    y: climateState.windY * b.mass * 0.00011
                });
                window.Matter.Body.setAngularVelocity(
                    b,
                    b.angularVelocity + climateState.windX * 0.00042 * (0.7 + Math.random() * 0.6)
                );
            }
        }
        window.Matter.Engine.update(gravityState.engine, dtMs > 0 ? dtMs : 16.67);
    } else {
        const dtSec = (dtMs > 0 ? dtMs : 16.67) / 1000;
        if (Math.abs(climateState.windX) > 0.15 || Math.abs(climateState.windY) > 0.15) {
            for (let i = 0; i < gravityState.items.length; i++) {
                const item = gravityState.items[i];
                if (gravityState.draggedItem === item || !item.body) continue;
                const b = item.body;
                b.vx += climateState.windX * 26 * dtSec;
                b.vy += climateState.windY * 16 * dtSec;
                b.va += climateState.windX * 0.06 * dtSec;
            }
        }
        stepFallbackPhysics(dtSec);
    }

    for (let i = 0; i < gravityState.items.length; i++) {
        const item = gravityState.items[i];
        const b = item.body;
        const pos = gravityState.useMatter ? b.position : b;
        const angle = b.angle || 0;
        const tx = pos.x - item.width / 2;
        const ty = pos.y - item.height / 2;
        item.el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${angle}rad)`;
    }

    gravityState.rafId = window.requestAnimationFrame(renderGravityFrame);
}

function checkPendingGravityElements() {
    if (!gravityState.active || gravityState.pendingItems.length === 0) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const remaining = [];

    for (let i = 0; i < gravityState.pendingItems.length; i++) {
        const el = gravityState.pendingItems[i];
        const rect = el.getBoundingClientRect();
        const inView = (
            rect.bottom > 10 &&
            rect.top < vh - 10 &&
            rect.right > -40 &&
            rect.left < vw + 40
        );

        if (inView && isElementVisibleForGravity(el, rect)) {
            spawnGravityBody(el, rect);
        } else {
            remaining.push(el);
        }
    }

    gravityState.pendingItems = remaining;
}

function attachGravityInteractionHandlers() {
    const onPointerDown = (e) => {
        if (!gravityState.active) return;
        if (e.target.closest('#playlist')) return;

        const fallingEl = e.target.closest('.gravity-falling-item');
        if (!fallingEl) return;

        const item = gravityState.items.find(entry => entry.el === fallingEl);
        if (!item) return;

        if (e.cancelable && e.pointerType === 'touch') {
            e.preventDefault();
        }

        gravityState.draggedItem = item;
        gravityState.dragStartPos = { x: e.clientX, y: e.clientY };
        gravityState.dragLastPos = { x: e.clientX, y: e.clientY };
        gravityState.dragMoved = false;
        fallingEl.classList.add('gravity-dragging');

        if (gravityState.useMatter && window.Matter && item.body) {
            const { Constraint, Composite } = window.Matter;
            const localPoint = {
                x: e.clientX - item.body.position.x,
                y: e.clientY - item.body.position.y
            };
            gravityState.dragConstraint = Constraint.create({
                pointA: { x: e.clientX, y: e.clientY },
                bodyB: item.body,
                pointB: localPoint,
                stiffness: 0.14,
                damping: 0.12,
                length: 0
            });
            Composite.add(gravityState.engine.world, gravityState.dragConstraint);
        }
    };

    const onPointerMove = (e) => {
        if (!gravityState.active || !gravityState.draggedItem) return;

        const dxStart = e.clientX - gravityState.dragStartPos.x;
        const dyStart = e.clientY - gravityState.dragStartPos.y;
        if (Math.hypot(dxStart, dyStart) > 6) {
            gravityState.dragMoved = true;
        }

        if (gravityState.useMatter && gravityState.dragConstraint) {
            gravityState.dragConstraint.pointA.x = e.clientX;
            gravityState.dragConstraint.pointA.y = e.clientY;
        } else if (gravityState.draggedItem.body) {
            const b = gravityState.draggedItem.body;
            const dx = e.clientX - gravityState.dragLastPos.x;
            const dy = e.clientY - gravityState.dragLastPos.y;
            b.x += dx;
            b.y += dy;
            b.vx = dx * 35;
            b.vy = dy * 35;
        }

        gravityState.dragLastPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = () => {
        if (!gravityState.draggedItem) return;

        if (gravityState.dragMoved) {
            gravityState.blockNextClick = true;
            setTimeout(() => {
                gravityState.blockNextClick = false;
            }, 80);
        }

        gravityState.draggedItem.el.classList.remove('gravity-dragging');
        if (gravityState.useMatter && gravityState.engine && window.Matter && gravityState.dragConstraint) {
            window.Matter.Composite.remove(gravityState.engine.world, gravityState.dragConstraint);
        }

        gravityState.dragConstraint = null;
        gravityState.draggedItem = null;
        gravityState.dragStartPos = null;
        gravityState.dragLastPos = null;
        gravityState.dragMoved = false;
    };

    const onClickCapture = (e) => {
        if (gravityState.blockNextClick && !e.target.closest('#playlist')) {
            e.preventDefault();
            e.stopPropagation();
            gravityState.blockNextClick = false;
        }
    };

    const onResize = () => {
        if (!gravityState.active) return;
        rebuildMatterBoundaries();
    };

    const onScroll = () => {
        checkPendingGravityElements();
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: false });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('click', onClickCapture, true);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });

    gravityState.handlers = {
        onPointerDown,
        onPointerMove,
        onPointerUp,
        onClickCapture,
        onResize,
        onScroll
    };
}

function startBrumaGravity() {
    if (gravityState.active) return;

    const playlistEl = document.getElementById('playlist');
    if (!playlistEl) return;

    if (ambientModeActive) {
        deactivateAmbientMode();
    }
    document.querySelector('.fab-menu-container')?.classList.remove('open');

    gravityState.active = true;
    gravityState.useMatter = typeof window.Matter !== 'undefined';

    if (gravityState.useMatter) {
        gravityState.engine = window.Matter.Engine.create({
            gravity: { x: 0, y: 1.15 }
        });
        rebuildMatterBoundaries();
    }

    // Fase 1: Medir todos los elementos antes de modificar el DOM
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const playlistRect = playlistEl.getBoundingClientRect();
    const playlistInView = (
        playlistRect.width > 0 &&
        playlistRect.height > 0 &&
        playlistRect.bottom > 60 &&
        playlistRect.top < vh - 60
    );

    const seen = new Set();
    const immediateMeasurements = [];
    const pendingElements = [];

    GRAVITY_SELECTORS.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            if (seen.has(el)) return;
            seen.add(el);

            const rect = el.getBoundingClientRect();
            if (!isElementVisibleForGravity(el, rect)) return;

            const isFixed = getComputedStyle(el).position === 'fixed' || Boolean(el.closest('.header-menu'));
            const inHorizontalView = rect.right > -60 && rect.left < vw + 60;
            const inVerticalView = isFixed || (rect.bottom > -120 && rect.top < vh + 120);

            if (inVerticalView && inHorizontalView) {
                immediateMeasurements.push({ el, rect });
            } else if (inHorizontalView) {
                pendingElements.push(el);
            }
        });
    });

    // Fase 2: Disolver contenedores para liberar position: fixed y evitar recortes
    document.body.classList.add('gravity-active');

    GRAVITY_CONTAINER_SELECTORS.forEach(selector => {
        document.querySelectorAll(selector).forEach(container => {
            container.classList.add('gravity-container-dissolve');
            gravityState.dissolvedContainers.push(container);
        });
    });

    GRAVITY_FADE_BG_SELECTORS.forEach(selector => {
        document.querySelectorAll(selector).forEach(bg => {
            bg.classList.add('gravity-fade-bg');
            gravityState.fadedBackgrounds.push(bg);
        });
    });

    // Fase 3: Mantener intacta la playlist en su lugar (o visible si estaba fuera de pantalla)
    gravityState.playlistEl = playlistEl;
    gravityState.playlistOriginalStyle = playlistEl.style.cssText;
    gravityState.playlistPlaceholder = createGravityPlaceholder(playlistEl, playlistRect);

    playlistEl.classList.add('gravity-playlist-pinned');
    if (playlistInView) {
        playlistEl.style.top = `${Math.max(12, playlistRect.top - 12)}px`;
        playlistEl.style.left = `${Math.max(12, playlistRect.left - 12)}px`;
        playlistEl.style.width = `${playlistRect.width + 24}px`;
        playlistEl.style.height = `${playlistRect.height + 24}px`;
        playlistEl.style.maxHeight = `${playlistRect.height + 24}px`;
        playlistEl.style.margin = '0px';
    } else {
        playlistEl.classList.add('gravity-playlist-docked');
    }

    // Fase 4: Convertir elementos en cuerpos rígidos que caen
    immediateMeasurements.forEach(({ el, rect }) => {
        spawnGravityBody(el, rect);
    });
    gravityState.pendingItems = pendingElements;

    attachGravityInteractionHandlers();
    gravityState.lastTime = performance.now();
    gravityState.rafId = window.requestAnimationFrame(renderGravityFrame);
}

function stopBrumaGravity() {
    if (!gravityState.active) return;

    gravityState.active = false;

    if (gravityState.rafId) {
        window.cancelAnimationFrame(gravityState.rafId);
        gravityState.rafId = null;
    }

    if (gravityState.handlers) {
        const h = gravityState.handlers;
        window.removeEventListener('pointerdown', h.onPointerDown);
        window.removeEventListener('pointermove', h.onPointerMove);
        window.removeEventListener('pointerup', h.onPointerUp);
        window.removeEventListener('pointercancel', h.onPointerUp);
        window.removeEventListener('click', h.onClickCapture, true);
        window.removeEventListener('resize', h.onResize);
        window.removeEventListener('scroll', h.onScroll);
        gravityState.handlers = null;
    }

    if (gravityState.useMatter && gravityState.engine && window.Matter) {
        window.Matter.World.clear(gravityState.engine.world, false);
        window.Matter.Engine.clear(gravityState.engine);
    }

    if (gravityState.playlistEl) {
        gravityState.playlistEl.classList.remove('gravity-playlist-pinned', 'gravity-playlist-docked');
        gravityState.playlistEl.style.cssText = gravityState.playlistOriginalStyle;
    }
    if (gravityState.playlistPlaceholder && gravityState.playlistPlaceholder.parentNode) {
        gravityState.playlistPlaceholder.parentNode.removeChild(gravityState.playlistPlaceholder);
    }

    gravityState.items.forEach(item => {
        item.el.classList.remove('gravity-falling-item', 'gravity-dragging');
        item.el.style.cssText = item.originalStyle;
        if (item.placeholder && item.placeholder.parentNode) {
            item.placeholder.parentNode.removeChild(item.placeholder);
        }
    });

    gravityState.dissolvedContainers.forEach(container => {
        container.classList.remove('gravity-container-dissolve');
    });

    gravityState.fadedBackgrounds.forEach(bg => {
        bg.classList.remove('gravity-fade-bg');
    });

    document.body.classList.remove('gravity-active');

    gravityState.engine = null;
    gravityState.boundaries = [];
    gravityState.items = [];
    gravityState.pendingItems = [];
    gravityState.dissolvedContainers = [];
    gravityState.fadedBackgrounds = [];
    gravityState.playlistEl = null;
    gravityState.playlistOriginalStyle = '';
    gravityState.playlistPlaceholder = null;
    gravityState.dragConstraint = null;
    gravityState.draggedItem = null;
    gravityState.dragMoved = false;
    gravityState.blockNextClick = false;
}

/* --------------------------------------------------------------- Clima Visual, Ventana Empañada y Viento --------------------------------------------------- */

const climateState = {
    initialized: false,
    progress: 0,
    particleTargetCount: 0,
    particles: [],
    fogTargetOpacity: 0,
    fogTextureCanvas: null,
    lastWipeTime: 0,
    lastWipePos: null,
    windX: 0,
    windY: 0,
    lastWindPointer: null,
    lastMotionAcc: null,
    motionPermissionRequested: false,
    rafId: null,
    lastTime: 0
};

function clampNumber(val, min, max) {
    return Math.max(min, Math.min(max, val));
}

function applyWindGust(gx, gy) {
    climateState.windX = clampNumber(climateState.windX + gx, -45, 45);
    climateState.windY = clampNumber(climateState.windY + gy, -25, 25);
    ensureClimateLoopRunning();
}

function buildFrostTextureCanvas() {
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;
    const off = document.createElement('canvas');
    off.width = vw;
    off.height = vh;
    const ctx = off.getContext('2d');
    if (!ctx) return off;

    const isDark = document.body.classList.contains('dark-mode');
    const baseFill = isDark ? 'rgba(138, 158, 184, 0.88)' : 'rgba(222, 232, 243, 0.90)';
    ctx.fillStyle = baseFill;
    ctx.fillRect(0, 0, vw, vh);

    // Manchas suaves de condensación irregular sobre el vidrio frío
    const blobCount = 34;
    for (let i = 0; i < blobCount; i++) {
        const x = Math.random() * vw;
        const y = Math.random() * vh;
        const r = Math.max(vw, vh) * (0.14 + Math.random() * 0.22);
        const grad = ctx.createRadialGradient(x, y, r * 0.08, x, y, r);
        if (isDark) {
            grad.addColorStop(0, i % 2 === 0 ? 'rgba(182, 200, 222, 0.26)' : 'rgba(92, 112, 138, 0.22)');
            grad.addColorStop(1, 'rgba(138, 158, 184, 0)');
        } else {
            grad.addColorStop(0, i % 2 === 0 ? 'rgba(255, 255, 255, 0.34)' : 'rgba(188, 206, 226, 0.24)');
            grad.addColorStop(1, 'rgba(222, 232, 243, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    }

    // Microgotas sutiles de escarcha/vapor
    const speckCount = Math.min(280, Math.floor((vw * vh) / 5000));
    ctx.fillStyle = isDark ? 'rgba(220, 235, 250, 0.14)' : 'rgba(255, 255, 255, 0.28)';
    for (let i = 0; i < speckCount; i++) {
        const sx = Math.random() * vw;
        const sy = Math.random() * vh;
        const sr = 0.6 + Math.random() * 1.8;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
    }

    return off;
}

function resizeClimateCanvases(preserveFog = true) {
    const pCanvas = document.getElementById('climate-particles-canvas');
    const fCanvas = document.getElementById('bruma-fog-canvas');
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (pCanvas) {
        pCanvas.width = vw;
        pCanvas.height = vh;
    }

    if (fCanvas) {
        let snapshot = null;
        if (preserveFog && fCanvas.width > 0 && fCanvas.height > 0 && climateState.fogTargetOpacity > 0) {
            snapshot = document.createElement('canvas');
            snapshot.width = fCanvas.width;
            snapshot.height = fCanvas.height;
            snapshot.getContext('2d')?.drawImage(fCanvas, 0, 0);
        }

        fCanvas.width = vw;
        fCanvas.height = vh;
        climateState.fogTextureCanvas = buildFrostTextureCanvas();

        const fCtx = fCanvas.getContext('2d');
        if (fCtx) {
            if (snapshot) {
                fCtx.drawImage(snapshot, 0, 0, vw, vh);
            } else if (climateState.fogTextureCanvas) {
                fCtx.drawImage(climateState.fogTextureCanvas, 0, 0);
            }
        }
    }
}

function wipeFogAtSegment(x1, y1, x2, y2, isTouch) {
    if (climateState.fogTargetOpacity <= 0.02) return;
    const fCanvas = document.getElementById('bruma-fog-canvas');
    if (!fCanvas) return;
    const ctx = fCanvas.getContext('2d');
    if (!ctx) return;

    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    const step = 10;
    const steps = Math.max(1, Math.ceil(dist / step));
    const radius = isTouch ? 54 : 44;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';

    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const px = x1 + dx * t;
        const py = y1 + dy * t;
        const grad = ctx.createRadialGradient(px, py, radius * 0.15, px, py, radius);
        grad.addColorStop(0, 'rgba(0, 0, 0, 0.95)');
        grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.55)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.restore();
    climateState.lastWipeTime = performance.now();
    ensureClimateLoopRunning();
}

function createClimateParticle(vw, vh, spawnInside = true) {
    const isVapor = Math.random() < 0.35;
    return {
        x: spawnInside ? Math.random() * vw : (Math.random() < 0.5 ? -20 : vw + 20),
        y: spawnInside ? Math.random() * vh : Math.random() * vh,
        r: isVapor ? (12 + Math.random() * 24) : (1.2 + Math.random() * 2.6),
        vx: (Math.random() - 0.35) * (isVapor ? 14 : 20),
        vy: isVapor ? (-4 - Math.random() * 8) : (6 + Math.random() * 14),
        alpha: isVapor ? (0.04 + Math.random() * 0.08) : (0.22 + Math.random() * 0.35),
        phase: Math.random() * Math.PI * 2,
        speedFactor: 0.6 + Math.random() * 0.9,
        kind: isVapor ? 'vapor' : 'ash'
    };
}

function updateClimateParticles(dtSec, now) {
    const pCanvas = document.getElementById('climate-particles-canvas');
    if (!pCanvas) return;
    const ctx = pCanvas.getContext('2d');
    if (!ctx) return;

    const vw = pCanvas.width;
    const vh = pCanvas.height;
    const target = climateState.particleTargetCount;

    while (climateState.particles.length < target) {
        climateState.particles.push(createClimateParticle(vw, vh, true));
    }
    if (climateState.particles.length > target) {
        climateState.particles.length = target;
    }

    ctx.clearRect(0, 0, vw, vh);
    if (target === 0) return;

    const isDark = document.body.classList.contains('dark-mode');
    const windX = climateState.windX;
    const windY = climateState.windY;

    for (let i = 0; i < climateState.particles.length; i++) {
        const pt = climateState.particles[i];
        const drift = Math.sin(now * 0.0008 + pt.phase) * 8;

        pt.x += (pt.vx + drift + windX * (16 + pt.speedFactor * 14)) * dtSec;
        pt.y += (pt.vy + windY * 6) * dtSec;

        if (pt.x < -pt.r * 2 - 20) pt.x = vw + pt.r * 2 + 10;
        if (pt.x > vw + pt.r * 2 + 20) pt.x = -pt.r * 2 - 10;
        if (pt.y < -pt.r * 2 - 20) pt.y = vh + pt.r * 2 + 10;
        if (pt.y > vh + pt.r * 2 + 20) pt.y = -pt.r * 2 - 10;

        if (pt.kind === 'vapor') {
            const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.r);
            const rgb = isDark ? '185, 205, 225' : '235, 242, 250';
            grad.addColorStop(0, `rgba(${rgb}, ${pt.alpha})`);
            grad.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
            ctx.fill();
        } else {
            const rgb = isDark ? '210, 222, 236' : '115, 132, 152';
            ctx.fillStyle = `rgba(${rgb}, ${pt.alpha})`;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

function updateFogRecondensation(dtMs, now) {
    if (climateState.fogTargetOpacity <= 0.02) return;
    if (now - climateState.lastWipeTime < 2400) return;

    const fCanvas = document.getElementById('bruma-fog-canvas');
    if (!fCanvas || !climateState.fogTextureCanvas) return;
    const fCtx = fCanvas.getContext('2d');
    if (!fCtx) return;

    const alphaStep = Math.min(0.045, 0.016 * (dtMs / 16.67));
    fCtx.save();
    fCtx.globalCompositeOperation = 'source-over';
    fCtx.globalAlpha = alphaStep;
    fCtx.drawImage(climateState.fogTextureCanvas, 0, 0, fCanvas.width, fCanvas.height);
    fCtx.restore();
}

function renderClimateLoop(now) {
    const dtMs = Math.min(now - (climateState.lastTime || now), 50);
    climateState.lastTime = now;
    const dtSec = (dtMs > 0 ? dtMs : 16.67) / 1000;

    // Decaimiento suave de la ráfaga de viento
    climateState.windX *= Math.pow(0.93, dtMs / 16.67);
    climateState.windY *= Math.pow(0.90, dtMs / 16.67);
    if (Math.abs(climateState.windX) < 0.05) climateState.windX = 0;
    if (Math.abs(climateState.windY) < 0.05) climateState.windY = 0;

    updateClimateParticles(dtSec, now);
    updateFogRecondensation(dtMs, now);

    const needsContinue = (
        climateState.particleTargetCount > 0 ||
        climateState.fogTargetOpacity > 0.02 ||
        Math.abs(climateState.windX) > 0.05 ||
        Math.abs(climateState.windY) > 0.05
    );

    if (needsContinue) {
        climateState.rafId = window.requestAnimationFrame(renderClimateLoop);
    } else {
        climateState.rafId = null;
    }
}

function ensureClimateLoopRunning() {
    if (!climateState.rafId) {
        climateState.lastTime = performance.now();
        climateState.rafId = window.requestAnimationFrame(renderClimateLoop);
    }
}

function updateVisualClimate(songIndex) {
    const total = songs.length;
    const p = total > 1 ? clampNumber(songIndex / (total - 1), 0, 1) : 1;
    const prevFogOpacity = climateState.fogTargetOpacity;
    climateState.progress = p;

    const tintOverlay = document.getElementById('climate-tint-overlay');
    const pCanvas = document.getElementById('climate-particles-canvas');
    const fCanvas = document.getElementById('bruma-fog-canvas');
    const isDark = document.body.classList.contains('dark-mode');

    // 1. Evolución de temperatura de color, brillo y contraste
    if (tintOverlay) {
        if (p <= 0.35) {
            const warm = 1 - p / 0.35;
            const tintAlpha = (isDark ? 0.07 : 0.11) * warm;
            tintOverlay.style.background = `radial-gradient(circle at 50% 15%, rgba(255, 206, 134, ${tintAlpha.toFixed(3)}) 0%, rgba(255, 185, 110, ${(tintAlpha * 0.45).toFixed(3)}) 100%)`;
            const filterVal = `contrast(${(1 + 0.04 * warm).toFixed(3)}) saturate(${(1 + 0.14 * warm).toFixed(3)}) brightness(${(1 + 0.04 * warm).toFixed(3)}) sepia(${(0.08 * warm).toFixed(3)})`;
            tintOverlay.style.backdropFilter = filterVal;
            tintOverlay.style.webkitBackdropFilter = filterVal;
        } else {
            const cold = (p - 0.35) / 0.65;
            const tintAlpha = (isDark ? 0.25 : 0.20) * cold;
            const rgb = isDark ? '74, 102, 138' : '116, 145, 180';
            tintOverlay.style.background = `linear-gradient(180deg, rgba(${rgb}, ${(tintAlpha * 0.85).toFixed(3)}) 0%, rgba(${rgb}, ${tintAlpha.toFixed(3)}) 100%)`;
            const filterVal = `contrast(${(1 - 0.14 * cold).toFixed(3)}) saturate(${(1 - 0.28 * cold).toFixed(3)}) brightness(${(1 - 0.06 * cold).toFixed(3)})`;
            tintOverlay.style.backdropFilter = filterVal;
            tintOverlay.style.webkitBackdropFilter = filterVal;
        }
    }

    // 2. Partículas lentas (vapor / ceniza suave desde la mitad en adelante)
    if (p < 0.30) {
        climateState.particleTargetCount = 0;
        if (pCanvas) pCanvas.style.opacity = '0';
    } else {
        const pFactor = (p - 0.30) / 0.70;
        climateState.particleTargetCount = Math.round(8 + pFactor * 48);
        if (pCanvas) pCanvas.style.opacity = String(clampNumber(0.35 + pFactor * 0.65, 0, 1));
    }

    // 3. Ventana empañada (cero al inicio, ligera en mitad, densa al final)
    let fogOpacity = 0;
    if (p >= 0.42 && p < 1) {
        fogOpacity = 0.10 + ((p - 0.42) / 0.58) * 0.32;
    } else if (p >= 1) {
        fogOpacity = 0.70;
    }
    climateState.fogTargetOpacity = fogOpacity;

    if (fCanvas) {
        fCanvas.style.opacity = fogOpacity.toFixed(3);
        if (fogOpacity > 0.02 && prevFogOpacity <= 0.02) {
            if (!climateState.fogTextureCanvas) {
                climateState.fogTextureCanvas = buildFrostTextureCanvas();
            }
            const fCtx = fCanvas.getContext('2d');
            if (fCtx && climateState.fogTextureCanvas) {
                fCtx.clearRect(0, 0, fCanvas.width, fCanvas.height);
                fCtx.drawImage(climateState.fogTextureCanvas, 0, 0, fCanvas.width, fCanvas.height);
            }
        } else if (fogOpacity >= 0.65 && prevFogOpacity < 0.65) {
            // Al entrar a la canción final, cerramos suavemente el empañado denso
            const fCtx = fCanvas.getContext('2d');
            if (fCtx && climateState.fogTextureCanvas) {
                fCtx.save();
                fCtx.globalCompositeOperation = 'source-over';
                fCtx.globalAlpha = 0.85;
                fCtx.drawImage(climateState.fogTextureCanvas, 0, 0, fCanvas.width, fCanvas.height);
                fCtx.restore();
            }
        }
    }

    ensureClimateLoopRunning();
}

function refreshClimateTheme() {
    if (!climateState.initialized) return;
    climateState.fogTextureCanvas = buildFrostTextureCanvas();
    const fCanvas = document.getElementById('bruma-fog-canvas');
    if (fCanvas && climateState.fogTargetOpacity > 0.02) {
        const fCtx = fCanvas.getContext('2d');
        if (fCtx && climateState.fogTextureCanvas) {
            fCtx.save();
            fCtx.globalCompositeOperation = 'source-atop';
            fCtx.drawImage(climateState.fogTextureCanvas, 0, 0, fCanvas.width, fCanvas.height);
            fCtx.restore();
        }
    }
    updateVisualClimate(currentSongIndex);
}

function requestMotionPermissionOnce() {
    if (climateState.motionPermissionRequested) return;
    climateState.motionPermissionRequested = true;

    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        DeviceMotionEvent.requestPermission().catch(() => {});
    }
}

function initClimateSystem() {
    if (climateState.initialized) return;
    climateState.initialized = true;

    resizeClimateCanvases(false);
    updateVisualClimate(currentSongIndex);

    window.addEventListener('resize', () => {
        resizeClimateCanvases(true);
    });

    let lastPointerMoveTime = 0;
    let lastTouchPos = null;

    window.addEventListener('pointerdown', (e) => {
        requestMotionPermissionOnce();
        climateState.lastWipePos = { x: e.clientX, y: e.clientY };
        climateState.lastWindPointer = { x: e.clientX, y: e.clientY, time: performance.now() };
        wipeFogAtSegment(e.clientX, e.clientY, e.clientX, e.clientY, e.pointerType === 'touch');
    }, { passive: true });

    window.addEventListener('pointermove', (e) => {
        const now = performance.now();
        lastPointerMoveTime = now;
        const prevWipe = climateState.lastWipePos || { x: e.clientX, y: e.clientY };
        wipeFogAtSegment(prevWipe.x, prevWipe.y, e.clientX, e.clientY, e.pointerType === 'touch');
        climateState.lastWipePos = { x: e.clientX, y: e.clientY };

        if (climateState.lastWindPointer) {
            const dt = Math.max(8, now - climateState.lastWindPointer.time);
            const vx = (e.clientX - climateState.lastWindPointer.x) / dt;
            const vy = (e.clientY - climateState.lastWindPointer.y) / dt;
            const speed = Math.hypot(vx, vy);

            if (gravityState.active && !gravityState.draggedItem && (Math.abs(vx) > 1.15 || speed > 1.35)) {
                const liftY = Math.min(0, vy * 2.4) - Math.abs(vx) * 1.4;
                applyWindGust(vx * 5.2, liftY);
            }
        }
        climateState.lastWindPointer = { x: e.clientX, y: e.clientY, time: now };
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        const now = performance.now();
        if (now - lastPointerMoveTime < 35) return;

        const t = e.touches[0];
        const prev = lastTouchPos || { x: t.clientX, y: t.clientY, time: now };
        wipeFogAtSegment(prev.x, prev.y, t.clientX, t.clientY, true);

        const dt = Math.max(8, now - prev.time);
        const vx = (t.clientX - prev.x) / dt;
        const vy = (t.clientY - prev.y) / dt;
        if (gravityState.active && !gravityState.draggedItem && Math.hypot(vx, vy) > 1.25) {
            applyWindGust(vx * 5.0, Math.min(0, vy * 2.2) - Math.abs(vx) * 1.3);
        }

        lastTouchPos = { x: t.clientX, y: t.clientY, time: now };
    }, { passive: true });

    const resetStroke = () => {
        climateState.lastWipePos = null;
        climateState.lastWindPointer = null;
        lastTouchPos = null;
    };
    window.addEventListener('pointerup', resetStroke, { passive: true });
    window.addEventListener('pointercancel', resetStroke, { passive: true });
    window.addEventListener('blur', resetStroke);

    window.addEventListener('devicemotion', (e) => {
        if (!gravityState.active) return;
        const acc = (e.acceleration && e.acceleration.x !== null)
            ? e.acceleration
            : e.accelerationIncludingGravity;
        if (!acc || acc.x === null) return;

        const now = performance.now();
        if (climateState.lastMotionAcc) {
            const dx = (acc.x || 0) - climateState.lastMotionAcc.x;
            const dy = (acc.y || 0) - climateState.lastMotionAcc.y;
            const mag = Math.hypot(dx, dy);

            if (mag > 8.5 && now - climateState.lastMotionAcc.time < 250) {
                applyWindGust(clampNumber(dx * 2.4, -32, 32), -Math.min(18, Math.abs(dy) * 0.9));
            }
        }

        climateState.lastMotionAcc = {
            x: acc.x || 0,
            y: acc.y || 0,
            time: now
        };
    });
}

document.addEventListener('DOMContentLoaded', initClimateSystem);