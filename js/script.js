
document.addEventListener('DOMContentLoaded', function () {
    const menuButton = document.querySelector('.menu-button');
    const desktopMenu = document.getElementById('dialog-id1');
    const mobileMenu = document.getElementById('mobile-menu');

    if (!menuButton || !desktopMenu || !mobileMenu) {
        console.warn('Меню или кнопка не найдены');
        return;
    }

    // Закрытие мобильного меню по крестику
    const mobileClose = mobileMenu.querySelector('.mobile-menu-close');
    if (mobileClose) {
        mobileClose.addEventListener('click', () => {
            mobileMenu.close();
        });
    }

    // Основная логика открытия меню
    menuButton.addEventListener('click', function () {
        if (window.innerWidth <= 375) {
            // Мобильное устройство — открываем полноэкранное меню
            mobileMenu.showModal();
        } else {
            // Десктоп — открываем боковое меню
            desktopMenu.showModal();
        }
    });

    // Закрытие по клику на бэкдроп (для мобильного меню)
    mobileMenu.addEventListener('click', function (e) {
        if (e.target === mobileMenu) {
            mobileMenu.close();
        }
    });

    // Закрытие по Esc (для обоих меню)
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            if (mobileMenu.open) mobileMenu.close();
            if (desktopMenu.open) desktopMenu.close();
        }
    });
});

// Блок Место
document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.button-place');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabId = button.dataset.tab;

            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');
        });
    });

    // === Слайдер с буллетами и миниатюрами ===
    const mainImg = document.querySelector('.main-img');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const bullets = document.querySelectorAll('.button-radio-slider-place');

    const images = [
        './images/Mask group (1).png',
        './images/Mask group (2).png',
        './images/image 5.png',
        './images/image 6.png',
        './images/image 7.png'
    ];

    function setActiveSlide(index) {
        mainImg.src = images[index];
        bullets.forEach((b, i) => b.classList.toggle('active', i === index));
        thumbnails.forEach((t, i) => t.classList.toggle('active-thumbnail', i === index - 1));
    }

    bullets.forEach((b, i) => b.addEventListener('click', () => setActiveSlide(i)));
    thumbnails.forEach((t, i) => t.addEventListener('click', () => setActiveSlide(i + 1)));
    setActiveSlide(0); // начальное состояние

    // === Карусель (Гостиница / Корпус / Домик) ===
    const prevBtn = document.querySelector('.btn-carousel-prev');
    const nextBtn = document.querySelector('.btn-carousel-next');
    const track = document.querySelector('.carousel-track');
    const descriptionBlock = document.querySelector('carousel-description');

    const descriptions = {
        'Гостиница': `
            <ul class="list-places-block">
                <li class="places-block-item">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </li>
                <li class="places-block-item">
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </li>
                <li class="places-block-item">
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </li>
                <li class="places-block-item">
                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </li>
                <li class="places-block-item">
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur... <a class="places-block-item-link" href="">подробнее →</a>
                </li>
            </ul>`,
        'Корпус': `
            <ul class="list-places-block">
                <li class="places-block-item">Апартаменты с кухней</li>
                <li class="places-block-item">Балконы, просторные номера</li>
                <li class="places-block-item">Идеально для семей</li>
                <li class="places-block-item">Близко к пляжу</li>
                <li class="places-block-item">Подробнее о корпусе <a class="places-block-item-link" href="#">подробнее →</a></li>
            </ul>`,
        'Домик': `
            <ul class="list-places-block">
                <li class="places-block-item">Отдельные уютные домики</li>
                <li class="places-block-item">Терраса, мангал</li>
                <li class="places-block-item">Полная приватность</li>
                <li class="places-block-item">Окружённые зеленью</li>
                <li class="places-block-item">Подробнее о домиках <a class="places-block-item-link" href="#">подробнее →</a></li>
            </ul>`
    };

    function updateBorders() {
        track.querySelectorAll('.list-carousel-item').forEach(item => {
            item.classList.remove('list-carousel-item-left', 'list-carousel-item-right');
        });
        if (track.children[0]) track.children[0].classList.add('list-carousel-item-left');
        if (track.children[2]) track.children[2].classList.add('list-carousel-item-right');
    }

    prevBtn.addEventListener('click', () => {
        track.appendChild(track.firstElementChild);
        updateBorders();
    });

    nextBtn.addEventListener('click', () => {
        track.insertBefore(track.lastElementChild, track.firstElementChild);
        updateBorders();
    });

    track.addEventListener('click', (e) => {
        const item = e.target.closest('.carousel-item');
        if (item) {
            const type = item.dataset.type;
            descriptionBlock.innerHTML = descriptions[type];
        }
    });

    updateBorders();
});




//Слайдеры
$(document).ready(function () {
    // Сохраняем оригинальные слайды для возможности возврата
    let $originalSlides = $('.slider_item').clone(true, true);

    // Функция инициализации слайдера
    function initSlider() {
        $('.slider-events').slick({
            accessibility:false,
            arrows: true,
            dots: true,
            adaptiveHeight: true,
            slidesToShow: 3,
            slidesToScroll: 1,
            speed: 1000,
            easing: 'linear',
            infinite: true,
            initialSlide: 0,
            autoplay: false,
            draggable: true,
            touchMove: true,
            waitForAnimate: false,
            centerMode: true,
            variableWidth: true,
            centerPadding: '0',
            rows: 1,
            responsive: [
                { breakpoint: 768, settings: { slidesToShow: 2 } },
                {
                    breakpoint: 375, settings: { slidesToShow: 1 },
                    centerMode: false,
                    variableWidth: false,
                    centerPadding: '0px'
                }
            ]
        });
    }

    // Инициализируем слайдер впервые (со всеми слайдами)
    initSlider();

    // Обработчик изменения селекта
    $('#events-select').on('change', function () {
        let filterValue = $(this).val(); // "" или "3","4","5"

        // Уничтожаем текущий слайдер
        if ($('.slider-events').hasClass('slick-initialized')) {
            $('.slider-events').slick('unslick');
        }

        // Очищаем контейнер
        $('.slider-events').empty();

        let $slidesToShow;
        if (filterValue === '') {
            // Показываем все — вставляем оригинальные клоны
            $slidesToShow = $originalSlides.clone(true, true);
        } else {
            // Фильтруем по data-quantity
            $slidesToShow = $originalSlides.filter('[data-quantity="' + filterValue + '"]').clone(true, true);
        }

        // Вставляем нужные слайды обратно в DOM
        $('.slider-events').append($slidesToShow);

        // Заново инициализируем слайдер
        initSlider();
    });
});

$(document).ready(function () {
    $('.slider').slick({
        accessibility:false,
        arrows: true,
        dots: true,
        adaptiveHeight: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        speed: 1000,
        easing: 'linear',
        infinite: true,
        initialSlide: 1,
        autoplay: false,
        pauseOnFocus: false,
        pauseOnHover: false,
        pauseOnDotsHover: false,
        draggable: true,
        touchThreshold: 200,
        touchMove: true,
        waitForAnimate: false,
        centerMode: true,
        variableWidth: true,
        rows: 1,
        responsive: [
            {
                breakpoint: 769,  // до 768px включительно
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 375,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    centerMode: false,
                    variableWidth: false,
                    arrows: false,
                    dots: true
                }
            }
        ]
    });
});




//Блок с преподавателями
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('sliderTrack');
    const slides = document.querySelectorAll('.teacher-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('dots');

    // Данные преподавателей
    const teachersData = {
        1: {
            name: "Сергей Чернов",
            system: "SLAVYOGA SYSTEM",
            photo: "./images/Mask group (28).png",
            text: "Опыт практики с 2005 года, опыт преподавания с 2007 года. Высшее медицинское образование, компетенция в сфере психологии и психотерапии. Начал свой путь йоги с многолетней практики по методике YOGA23 Андрея Сидерского, затем, знакомясь с различными школами, стилями и направлениями, на основе личного опыта."
        },
        2: {
            name: "Татьяна Иларionова",
            system: "Йога-нидра мастер",
            photo: "./images/image 5 (1).png",
            text: "Специалист по глубокому расслаблению и медитации. Проводит занятия по йога-нидре более 10 лет... <a href='#' class='more-link'>подробнее →</a>"
        },
        3: {
            name: "Александра Цинк",
            system: "Хатха-йога",
            photo: "./images/image 6 (1).png",
            text: "Мастер классической хатха-йоги. Обучает правильной работе с асанами и дыханием... <a href='#' class='more-link'>подробнее →</a>"
        },
        4: {
            name: "Михаил Константинов",
            system: "Аштанга + Пранаяма",
            photo: "./images/image 7 (1).png",
            text: "Практик аштанга-виньяса йоги и пранаямы. Сертифицированный преподаватель... <a href='#' class='more-link'>подробнее →</a>"
        },
        5: {
            name: "Людмила Гершенштейн",
            system: "Йога-нидра и восстановление",
            photo: "./images/image 8.png",
            text: "Эксперт по восстановительным практикам и йога-нидре. Помогает справляться со стрессом... <a href='#' class='more-link'>подробнее →</a>"
        },
        6: {
            name: "Алёна Тихонова",
            system: "Хатха-йога",
            photo: "./images/image 9.png",
            text: "Преподаватель хатха-йоги с мягким подходом. Подходит для начинающих... <a href='#' class='more-link'>подробнее →</a>"
        },
        7: {
            name: "Наталья Алаева",
            system: "Аштанга-виньяса",
            photo: "./images/image 10.png",
            text: "Динамичная практика аштанга-йоги. Для тех, кто любит интенсивные занятия... <a href='#' class='more-link'>подробнее →</a>"
        },
        8: {
            name: "Гван Саптус",
            system: "Пранаяма и медитация",
            photo: "./images/image 11.png",
            text: "Мастер дыхательных техник и глубоких медитаций. Ученик индийских гуру... <a href='#' class='more-link'>подробнее →</a>"
        }
    };

    let currentPage = 0;
    const slidesPerPage = 5; // сколько видно одновременно

    // Создание буллитов
    function createDots() {
        dotsContainer.innerHTML = '';
        const totalPages = Math.ceil(slides.length / slidesPerPage);
        for (let i = 0; i < totalPages; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === currentPage) dot.classList.add('active');
            dot.addEventListener('click', () => goToPage(i));
            dotsContainer.appendChild(dot);
        }
    }

    // Переход на страницу
    function goToPage(page) {
        const maxPage = Math.ceil(slides.length / slidesPerPage) - 1;
        if (page < 0) page = 0;
        if (page > maxPage) page = maxPage;

        currentPage = page;
        const offset = -currentPage * slidesPerPage * (160 + 20); // 150px ширина + 20px margin
        track.style.transform = `translateX(${offset}px)`;

        // Обновляем буллиты
        document.querySelectorAll('.dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentPage);
        });
    }

    // Фильтрация слайдов
    function filterSlides() {
        const festival = document.getElementById('festival').value;
        const direction = document.getElementById('direction').value;

        let visibleSlides = 0;

        slides.forEach(slide => {
            const festMatch = festival === 'all' || slide.dataset.festival.includes(festival);
            const dirMatch = direction === 'all' || slide.dataset.direction.includes(direction);

            if (festMatch && dirMatch) {
                slide.style.display = 'block';
                visibleSlides++;
            } else {
                slide.style.display = 'none';
            }
        });

        // Сбрасываем позицию и пересоздаём буллиты
        currentPage = 0;
        goToPage(0);
        createDots();
    }

    // Обновление основной карточки
    function updateMainCard(teacherId) {
        const data = teachersData[teacherId];
        if (!data) return;

        document.getElementById('mainName').textContent = data.name;
        document.getElementById('mainSystem').textContent = data.system;
        document.getElementById('mainPhoto').src = data.photo;
        document.getElementById('mainText').innerHTML = data.text;

        // Подсвечиваем активный слайд
        slides.forEach(s => s.classList.remove('active'));
        const activeSlide = document.querySelector(`.teacher-slide[data-id="${teacherId}"]`);
        if (activeSlide) activeSlide.classList.add('active');
    }

    // Клик по слайду
    track.addEventListener('click', (e) => {
        const slide = e.target.closest('.teacher-slide');
        if (slide && slide.style.display !== 'none') {
            const id = slide.dataset.id;
            updateMainCard(id);
        }
    });

    // Стрелки
    prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
    nextBtn.addEventListener('click', () => goToPage(currentPage + 1));

    // Фильтры
    document.getElementById('festival').addEventListener('change', filterSlides);
    document.getElementById('direction').addEventListener('change', filterSlides);

    // Инициализация
    createDots();
    updateMainCard(1); // по умолчанию первый
});





//Блок с видео
document.addEventListener('DOMContentLoaded', function () {
    const video = document.getElementById('mainVideoElement');
    const customPlayButton = document.getElementById('customPlayButton');
    const playlist = document.getElementById('playlist');
    const playlistItems = playlist.querySelectorAll('.playlist-item');
    const thumb = document.getElementById('scrollbarThumb');

    let controlsShown = false;
    let hideTimeout = null;

    function checkButtonVisibility() {
        clearTimeout(hideTimeout);

        if (video.paused || video.ended) {
            customPlayButton.classList.remove('hidden', 'playing');
        } else {
            hideTimeout = setTimeout(() => {
                if (!video.parentElement.matches(':hover')) {
                    customPlayButton.classList.add('hidden');
                }
            }, 800);
        }
    }

    function loadVideo(src, poster) {
        video.querySelector('source').src = src;
        video.load();  // Важно вызвать load() после смены src
        video.poster = poster;

        video.pause();
        customPlayButton.classList.remove('hidden', 'playing');
        checkButtonVisibility();
    }

    // КЛЮЧЕВОЙ обработчик с Promise
    customPlayButton.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        if (video.paused || video.ended) {
            const playPromise = video.play();

            if (playPromise !== undefined) {
                playPromise
                    .then(() => {
                        customPlayButton.classList.add('playing');
                        customPlayButton.classList.remove('hidden');

                        if (!controlsShown) {
                            video.setAttribute('controls', 'true');
                            controlsShown = true;
                        }

                        checkButtonVisibility();
                    })
                    .catch(err => {
                        console.error('Ошибка воспроизведения:', err);
                        // Если ошибка — кнопка остаётся с Play
                        customPlayButton.classList.remove('playing', 'hidden');
                    });
            }
        } else {
            video.pause();
            customPlayButton.classList.remove('playing', 'hidden');
        }
    });

    // Наведение/уход мыши
    const videoContainer = video.parentElement;

    videoContainer.addEventListener('mouseenter', () => {
        clearTimeout(hideTimeout);
        customPlayButton.classList.remove('hidden');
    });

    videoContainer.addEventListener('mouseleave', () => {
        checkButtonVisibility();
    });

    video.addEventListener('ended', () => {
        customPlayButton.classList.remove('playing', 'hidden');
    });

    // Плейлист
    playlistItems.forEach(item => {
        item.addEventListener('click', function () {
            playlistItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            loadVideo(this.dataset.video, this.dataset.poster);
        });
    });

    // Скроллбар (без изменений)
    function updateThumb() {
        const scrollPercent = playlist.scrollTop / (playlist.scrollHeight - playlist.clientHeight);
        const trackHeight = playlist.clientHeight;
        const thumbHeight = Math.max(trackHeight * (trackHeight / playlist.scrollHeight), 40);

        thumb.style.height = `${thumbHeight}px`;
        thumb.style.top = `${scrollPercent * (trackHeight - thumbHeight)}px`;
    }

    playlist.addEventListener('scroll', updateThumb);
    window.addEventListener('resize', updateThumb);
    updateThumb();

    // Drag ползунка (без изменений)
    let isDragging = false;
    thumb.addEventListener('mousedown', (e) => {
        isDragging = true;
        const startY = e.clientY;
        const startTop = playlist.scrollTop;

        const onMouseMove = (e) => {
            if (!isDragging) return;
            const deltaY = e.clientY - startY;
            const ratio = deltaY / (playlist.clientHeight - parseInt(thumb.style.height || 40));
            playlist.scrollTop = startTop + ratio * (playlist.scrollHeight - playlist.clientHeight);
        };

        const onMouseUp = () => {
            isDragging = false;
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        };

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    });

    // Первое видео
    const initialItem = playlist.querySelector('.playlist-item.active');
    if (initialItem) {
        loadVideo(initialItem.dataset.video, initialItem.dataset.poster);
    }
});






// Блок с галлереей
document.addEventListener('DOMContentLoaded', function () {
    // Кнопка "смотреть еще"
    const btn = document.getElementById('galleryBtn');
    const extra1 = document.getElementById('extraGallery1');
    const extra2 = document.getElementById('extraGallery2');

    // Lightbox элементы
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');

    let clickCount = 0;
    let currentImages = []; // Массив фото текущего блока
    let currentIndex = 0;

    // Логика кнопки "смотреть еще"
    if (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            clickCount++;

            if (clickCount === 1) {
                extra1.style.display = 'grid';
            } else if (clickCount === 2) {
                extra1.style.display = 'grid';
                extra2.style.display = 'grid';
                btn.textContent = 'смотреть еще';
            } else if (clickCount >= 3) {
                window.location.href = './photo.html';
            }
        });
    }

    // Открытие lightbox
    document.querySelectorAll('.gallery-img').forEach(img => {
        img.addEventListener('click', function () {
            // Определяем, в каком контейнере находится фото
            const container = this.closest('.container-gallery, .container-gallery-continuation');
            currentImages = Array.from(container.querySelectorAll('.gallery-img'));
            currentIndex = currentImages.indexOf(this);

            openLightbox(this.src);
        });
    });

    function openLightbox(src) {
        lightboxImg.src = src;
        lightbox.classList.add('active');
        updateArrows();
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
        lightboxImg.src = currentImages[currentIndex].src;
        updateArrows();
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % currentImages.length;
        lightboxImg.src = currentImages[currentIndex].src;
        updateArrows();
    }

    function updateArrows() {
        prevBtn.style.display = currentImages.length > 1 ? 'flex' : 'none';
        nextBtn.style.display = currentImages.length > 1 ? 'flex' : 'none';
    }

    // События
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
    });
    prevBtn.addEventListener('click', showPrev);
    nextBtn.addEventListener('click', showNext);

    // Клавиши ← →
    document.addEventListener('keydown', function (e) {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') showPrev();
            if (e.key === 'ArrowRight') showNext();
            if (e.key === 'Escape') closeLightbox();
        }
    });
});






//Блок с отзывами
$(document).ready(function () {
    $('.slider-video').slick({
        accessibility:false,
        arrows: true,
        dots: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        speed: 1000,
        infinite: true,
        initialSlide: 1,
        autoplay: false,
        centerMode: true,
        variableWidth: true,
        adaptiveHeight: false
    });

    const $customButton = $('#customPlayButton-video-slider');
    const $playIcon = $customButton.find('.play-icon-video-slider');
    const $pauseIcon = $customButton.find('.pause-icon-video-slider');

    let currentVideo = null;
    let controlsShown = false;
    let hideTimeout = null;  // Таймер для задержки скрытия

    // Функция проверки: нужно ли скрывать кнопку
    function checkButtonVisibility() {
        if (!currentVideo) return;

        if (currentVideo.paused) {
            // На паузе — кнопка всегда видна
            $customButton.removeClass('hidden');
        } else {
            // Видео играет — скрываем с задержкой, если мышь не над центральным слайдом
            clearTimeout(hideTimeout);
            hideTimeout = setTimeout(() => {
                const $centerSlide = $('.slider-video .slick-center');
                if (!$centerSlide.is(':hover')) {
                    $customButton.addClass('hidden');
                }
            }, 800);  // Задержка 800мс — чтобы не моргала при случайном движении
        }
    }

    function updateCurrentVideo() {
        if (currentVideo) {
            currentVideo.pause();
        }

        const $centerVideo = $('.slider-video .slick-center .slider-video-reviews');
        currentVideo = $centerVideo[0];

        if (currentVideo) {
            // Сбрасываем иконку на Play
            $playIcon.show();
            $pauseIcon.hide();
            $customButton.removeClass('hidden');  // Показываем кнопку при смене слайда

            // Восстанавливаем controls, если уже показывали
            if (controlsShown) {
                currentVideo.setAttribute('controls', 'controls');
                currentVideo.classList.add('show-controls');
            } else {
                currentVideo.removeAttribute('controls');
                currentVideo.classList.remove('show-controls');
            }
        }

        // Сразу проверяем видимость кнопки
        checkButtonVisibility();
    }

    // Клик по кастомной кнопке
    $customButton.on('click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        if (!currentVideo) return;

        if (currentVideo.paused) {
            currentVideo.play();
            $playIcon.hide();
            $pauseIcon.show();

            if (!controlsShown) {
                currentVideo.setAttribute('controls', 'controls');
                currentVideo.classList.add('show-controls');
                controlsShown = true;
            }

            // После запуска — начинаем отслеживать скрытие
            checkButtonVisibility();
        } else {
            currentVideo.pause();
            $playIcon.show();
            $pauseIcon.hide();
            $customButton.removeClass('hidden');  // При паузе сразу показываем
        }
    });

    // Наведение мыши на центральный слайд — показываем кнопку
    $(document).on('mouseenter', '.slider-video .slick-center', function () {
        clearTimeout(hideTimeout);
        $customButton.removeClass('hidden');
    });

    // Уход мыши с центрального слайда — запускаем таймер скрытия (если видео играет)
    $(document).on('mouseleave', '.slider-video .slick-center', function () {
        checkButtonVisibility();
    });

    // При смене слайда
    $('.slider-video').on('afterChange', function () {
        updateCurrentVideo();
    });

    // Инициализация
    updateCurrentVideo();
});

$(document).ready(function () {
    $('.slider-reviews').slick({
        accessibility:false,
        arrows: true,
        dots: true,
        adaptiveHeight: false,
        slidesToShow: 3,
        slidesToScroll: 1,
        speed: 1000,
        easing: 'linear',
        infinite: true,
        initialSlide: 1,
        autoplay: false,
        pauseOnFocus: false,
        pauseOnHover: false,
        pauseOnDotsHover: false,
        draggable: true,
        touchThreshold: 200,
        touchMove: true,
        waitForAnimate: false,
        centerMode: true,
        variableWidth: true,
    });
});









//Блок с билетами
document.addEventListener("DOMContentLoaded", () => {

    // ======== БИЛЕТЫ (+ / - и расчет) ========
    const ticketBanners = document.querySelectorAll(".ticket-banner");
    const totalPriceEl = document.getElementById("total-price");
    const selectedListEl = document.getElementById("selected-list");

    ticketBanners.forEach(banner => {
        const minusBtn = banner.querySelector(".ticket-minus");
        const plusBtn = banner.querySelector(".ticket-plus");
        const qtyEl = banner.querySelector(".ticket-quantity");
        const price = parseInt(banner.dataset.price);
        const name = banner.querySelector(".ticket-banner-title").innerText.trim();

        plusBtn.addEventListener("click", () => {
            let current = parseInt(qtyEl.textContent);
            qtyEl.textContent = current + 1;
            updateSummary();
        });

        minusBtn.addEventListener("click", () => {
            let current = parseInt(qtyEl.textContent);
            if (current > 0) qtyEl.textContent = current - 1;
            updateSummary();
        });
    });

    // ======== ДОП.УСЛУГИ (+ / -) ========
    function changeQty(button, delta) {
        const qtyEl = button.parentElement.querySelector("span");
        let qty = parseInt(qtyEl.textContent);
        qty = Math.max(0, qty + delta);
        qtyEl.textContent = qty;
        updateSummary();
    }

    window.changeQty = changeQty; // чтобы onclick из HTML работал

    // ======== АККОРДЕОН ========
    window.toggleSection = function (id) {
        const item = document.getElementById(id);
        const header = item.querySelector(".accordion-header");
        const content = item.querySelector(".accordion-content");
        header.classList.toggle("open");
        content.classList.toggle("open");
    };

    // ======== ПОДСЧЕТ ИТОГО ========
    function updateSummary() {
        let total = 0;
        selectedListEl.innerHTML = "";

        // Билеты
        ticketBanners.forEach(banner => {
            const qty = parseInt(banner.querySelector(".ticket-quantity").textContent);
            const name = banner.querySelector(".ticket-banner-title").innerText.trim();
            const price = parseInt(banner.dataset.price);
            if (qty > 0 && price > 0) {
                total += qty * price;
                const span = document.createElement("span");
                span.textContent = `${name} — ${qty} шт. × ${price} ₽`;
                selectedListEl.appendChild(span);
            }
        });

        // Доп.услуги
        document.querySelectorAll(".option-row").forEach(row => {
            const qty = parseInt(row.querySelector(".quantity span").textContent);
            const priceText = row.querySelector(".price-value").textContent.replace("₽", "").trim();
            const price = parseInt(priceText);
            const name = row.querySelector(".option-name-text").innerText.replace(/\s+/g, " ").trim();
            if (qty > 0) {
                total += qty * price;
                const span = document.createElement("span");
                span.textContent = `${name} — ${qty} шт. × ${price} ₽`;
                selectedListEl.appendChild(span);
            }
        });

        totalPriceEl.textContent = total + " ₽";
    }

    // ======== ВЫПАДАЮЩИЙ СПИСОК (заглушка) ========
    const select = document.getElementById("festival");
    select.addEventListener("change", () => {
        // можно реализовать фильтрацию — сейчас просто сбрасывает выбор
        ticketBanners.forEach(b => b.querySelector(".ticket-quantity").textContent = 0);
        document.querySelectorAll(".option-row .quantity span").forEach(q => q.textContent = 0);
        updateSummary();
    });

    // ======== КАРУСЕЛЬ ЦЕН ========
    const carouselBtns = document.querySelectorAll(".price-period-carousel-button");
    const prev = document.querySelector(".price-period-button-prev");
    const next = document.querySelector(".price-period-button-next");
    let index = 1;

    function setActive(i) {
        carouselBtns.forEach((btn, idx) => {
            btn.classList.toggle("active", idx === i);
        });
    }

    prev.addEventListener("click", () => {
        index = (index - 1 + carouselBtns.length) % carouselBtns.length;
        setActive(index);
    });

    next.addEventListener("click", () => {
        index = (index + 1) % carouselBtns.length;
        setActive(index);
    });

}); 