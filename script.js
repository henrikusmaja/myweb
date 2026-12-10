const contacts = document.querySelectorAll('.whadupContact');
const allChats = document.querySelectorAll('.chatMessages');
const refreshButton = document.querySelector('.restartIcon');
const wallpaperCircles = document.querySelectorAll('.colourCircle.wallpaperOption');
const bubbleChatCircles = document.querySelectorAll('.colourCircle.bubbleOption');

// to show the chat
contacts.forEach(contact => {
    contact.addEventListener('click', function () {
        chatAppearsFunc(contact);
    });
});

// to reload the page
refreshButton.addEventListener('click', refreshPageFunc);

function chatAppearsFunc(contact) {
    allChats.forEach(chat => {
        chat.classList.add('hidden');
    });

    document.querySelector(`[data-chat="${contact.dataset.contact}"]`).classList.remove('hidden');
    document.querySelector('.chatContactName h3').textContent = contact.dataset.name;
    document.querySelector('.chatPartOneContact img').src = contact.dataset.image;
}

function refreshPageFunc() {
    window.location.reload();
}

document.querySelector('[data-chat="welcome"]').classList.remove('hidden');

// last message under each contact
contacts.forEach(contact => {
    const chat = document.querySelector(`[data-chat="${contact.dataset.contact}"]`);
    const lastMessage = chat.lastElementChild;

    if (lastMessage.querySelector('img')) {
        contact.querySelector('.lastMessage p').textContent = 'Photo';
    } else if (lastMessage.querySelector('iframe')) {
        contact.querySelector('.lastMessage p').textContent = 'Audio';
    } else if (lastMessage.querySelector('.techList')) {
        contact.querySelector('.lastMessage p').textContent = 'Tech stack';
    } else {
        contact.querySelector('.lastMessage p').textContent = lastMessage.querySelector('p').textContent;
    }
});


// settings
const settingsButton = document.querySelector('.settingsIcon');
const settingsPanel = document.querySelector('.settingsPanel');
const backButton = document.querySelector('.backIcon');
const applyButton = document.querySelector('.applyButton');
const bubbleOptions = document.querySelectorAll('.bubbleOption');
const wallpaperOptions = document.querySelectorAll('.wallpaperOption');
const uploadButton = document.querySelector('.uploadOption');
const uploadInput = document.querySelector('.uploadInput');
const chatBackground = document.querySelector('.chatPartTwo');

let savedBubble = localStorage.getItem('bubble') || '#154d38';
let savedColour = localStorage.getItem('wallpaperColour') || '#1a1a1a';
let savedPicture = localStorage.getItem('wallpaperPicture') || '';

let newBubble = savedBubble;
let newColour = savedColour;
let newPicture = savedPicture;

bubbleOptions.forEach(option => {
    option.style.backgroundColor = option.dataset.colour;
});

wallpaperOptions.forEach(option => {
    option.style.backgroundColor = option.dataset.colour;
});

changeLook(savedBubble, savedColour, savedPicture);

function changeLook(bubble, colour, picture) {
    document.querySelectorAll('.myBubble').forEach(myBubble => {
        myBubble.style.backgroundColor = bubble;
    });

    chatBackground.style.backgroundColor = colour;

    if (picture) {
        chatBackground.style.backgroundImage = `url(${picture})`;
    } else {
        chatBackground.style.backgroundImage = '';
    }
}

settingsButton.addEventListener('click', function () {
    settingsPanel.classList.remove('hidden');
});

bubbleOptions.forEach(option => {
    option.addEventListener('click', function () {
        newBubble = option.dataset.colour;
        changeLook(newBubble, newColour, newPicture);
    });
});

wallpaperOptions.forEach(option => {
    option.addEventListener('click', function () {
        newColour = option.dataset.colour;
        newPicture = '';
        changeLook(newBubble, newColour, newPicture);
    });
});

uploadButton.addEventListener('click', function () {
    uploadInput.click();
});

uploadInput.addEventListener('change', function () {
    const picture = new Image();
    picture.src = URL.createObjectURL(uploadInput.files[0]);

    // make the picture 1000px wide so it fits in localStorage
    picture.onload = function () {
        const canvas = document.createElement('canvas');
        canvas.width = 1000;
        canvas.height = picture.height * (1000 / picture.width);
        canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);

        newPicture = canvas.toDataURL('image/jpeg', 0.8);
        changeLook(newBubble, newColour, newPicture);
    };
});

backButton.addEventListener('click', function () {
    newBubble = savedBubble;
    newColour = savedColour;
    newPicture = savedPicture;
    changeLook(savedBubble, savedColour, savedPicture);
    settingsPanel.classList.add('hidden');
});

applyButton.addEventListener('click', function () {
    savedBubble = newBubble;
    savedColour = newColour;
    savedPicture = newPicture;

    localStorage.setItem('bubble', savedBubble);
    localStorage.setItem('wallpaperColour', savedColour);
    localStorage.setItem('wallpaperPicture', savedPicture);

    settingsPanel.classList.add('hidden');
});

function removeSelection(colourCircles) {
    colourCircles.forEach(option => {
        option.style.outlineStyle = 'none';
    });
}

wallpaperCircles.forEach(option =>{
    option.addEventListener('click', function () {
        removeSelection(wallpaperCircles);
        option.style.outlineStyle = 'solid';
    });
});

bubbleChatCircles.forEach(option =>{
    option.addEventListener('click', function () {
        removeSelection(bubbleChatCircles);
        option.style.outlineStyle = 'solid';
    });
});




// ai
// need to learn abt this tmr bro, for real
// const header = document.querySelector('.contactPartOne');
// const box = document.querySelector('.box'); // ← change this to your big box's class

// let isDragging = false; // the on/off switch
// let gapX = 0;
// let gapY = 0;

// Step 1: mouse down on the header → switch on, save the gap
// header.addEventListener('mousedown', function (e) {
//   isDragging = true;
//   const rect = box.getBoundingClientRect();
//   gapX = e.clientX - rect.left;
//   gapY = e.clientY - rect.top;
//   e.preventDefault(); // stops text from getting highlighted while dragging
// });

// // Step 2: mouse moves → if switched on, move the box
// document.addEventListener('mousemove', function (e) {
//   if (!isDragging) return;
//   box.style.left = (e.clientX - gapX) + 'px';
//   box.style.top = (e.clientY - gapY) + 'px';
// });

// // Step 3: mouse up → switch off
// document.addEventListener('mouseup', function () {
//   isDragging = false;
// });


// ===== CHAT BOX: DRAG, MINIMISE, CLOSE, LOGO =====
const box      = document.querySelector('.box');            // your big box
const header   = document.querySelector('.contactPartOne'); // the part you drag from
const minBtn   = document.querySelector('.yellowButton');   // the − button
const closeBtn = document.querySelector('.redButton');      // the × button
const logo     = document.querySelector('.logoWrapper');        // the logo
const logoWrapper = document.querySelector('.logoWrapper');
const settingsLogo = document.querySelector('.settingsLogo');
const logoLabel = document.querySelector('.logoLabel');
const settingsWrapper = document.querySelector('.settingsWrapper');

// Remember how the header looked at the start, so we can put it back
const startName  = document.querySelector('.chatContactName h3').textContent;
const startImage = document.querySelector('.chatPartOneContact img').src;

function makeDraggable(handle, target) {
    let isDragging = false;
    let gapX = 0, gapY = 0;
    let startX = 0, startY = 0;
    const dragInfo = { moved: false };

    handle.addEventListener('mousedown', function (e) {
        // Don't drag when pressing things marked "noDrag" (like − and ×)
        if (e.target.closest('.noDrag')) return;

        isDragging = true;
        dragInfo.moved = false;
        startX = e.clientX;
        startY = e.clientY;

        const rect = target.getBoundingClientRect();
        gapX = e.clientX - rect.left;
        gapY = e.clientY - rect.top;

        target.style.right = 'auto';
        target.style.bottom = 'auto';
        target.style.transform = 'none';
        target.style.left = rect.left + 'px';
        target.style.top = rect.top + 'px';
        e.preventDefault();
    });

    document.addEventListener('mousemove', function (e) {
        if (!isDragging) return;
        logoLabel.style.visibility = 'hidden';

        const distX = Math.abs(e.clientX - startX);
        const distY = Math.abs(e.clientY - startY);
        if (distX > 4 || distY > 4) dragInfo.moved = true;

        target.style.left = (e.clientX - gapX) + 'px';
        target.style.top = (e.clientY - gapY) + 'px';
    });

    document.addEventListener('mouseup', function () {
        isDragging = false;
        logoLabel.style.visibility = 'visible';
    });

    return dragInfo;
}

makeDraggable(header, box);
const logoDrag = makeDraggable(logo, logoWrapper);
const settingsDrag = makeDraggable(settingsLogo, settingsWrapper);


// ===== STATE =====
let state = 'open';

minBtn.addEventListener('click', function () {
    box.classList.add('hidden');
    state = 'minimised';
});

closeBtn.addEventListener('click', function () {
    box.classList.add('hidden');
    state = 'closed';
});

logo.addEventListener('click', function () {
    if (logoDrag.moved) return;
    if (state === 'open') return;
    if (state === 'closed') resetBox();
    box.classList.remove('hidden');
    state = 'open';
});

// Back to the welcome screen and starting position
function resetBox() {
    // Show only the welcome chat
    allChats.forEach(chat => chat.classList.add('hidden'));
    document.querySelector('[data-chat="welcome"]').classList.remove('hidden');

    // Put the header name and picture back
    document.querySelector('.chatContactName h3').textContent = startName;
    document.querySelector('.chatPartOneContact img').src = startImage;

    // Back to the starting position from the CSS
    box.style.left = '';
    box.style.top = '';
    box.style.right = '';
    box.style.bottom = '';
    box.style.transform = '';
}


// ===== SETTINGS MODAL =====
const settingsOverlay  = document.querySelector('.settingsOverlay');
const closeSettingsBtn = document.querySelector('.closeSettings');

// open: click the settings logo
settingsLogo.addEventListener('click', function () {
    if (settingsDrag.moved) return;   // it was a drag, not a click
    settingsOverlay.classList.remove('hidden');
});

// close: click the X
closeSettingsBtn.addEventListener('click', function () {
    settingsOverlay.classList.add('hidden');
});

// ===== PAGE WALLPAPER =====
const changeWallpaperRow   = document.querySelector('.changeWallpaperRow');
const pageWallpaperPanel   = document.querySelector('.pageWallpaperPanel');
const pageWallpaperOptions = document.querySelectorAll('.pageWallpaperOption');
const pageUploadButton     = document.querySelector('.pageUploadOption');
const pageUploadInput      = document.querySelector('.pageUploadInput');

// 1. When the page loads, put back the saved wallpaper (if there is one)
const savedPageWallpaper = localStorage.getItem('pageWallpaper');
if (savedPageWallpaper) {
    document.body.style.backgroundImage = savedPageWallpaper;
}

// 2. Show each option's wallpaper inside its circle
pageWallpaperOptions.forEach(option => {
    option.style.backgroundImage = option.dataset.wallpaper;
});

// 3. Change the wallpaper AND save it
function setPageWallpaper(value) {
    document.body.style.backgroundImage = value;
    try {
        localStorage.setItem('pageWallpaper', value);
    } catch (error) {
        alert('That picture is too big to save. Try a smaller one.');
    }
}

// 4. Click the row → open/close the options
changeWallpaperRow.addEventListener('click', function () {
    pageWallpaperPanel.classList.toggle('hidden');
    changeWallpaperRow.classList.toggle('open');
});

// 5. Click an option → use it
pageWallpaperOptions.forEach(option => {
    option.addEventListener('click', function () {
        removeSelection(pageWallpaperOptions);
        option.style.outlineStyle = 'solid';
        setPageWallpaper(option.dataset.wallpaper);
    });
});

// 6. Click + → open the file picker
pageUploadButton.addEventListener('click', function () {
    pageUploadInput.click();
});

// 7. A file was picked → shrink it, then use it
pageUploadInput.addEventListener('change', function () {
    const file = pageUploadInput.files[0];
    if (!file) return;

    const picture = new Image();
    picture.src = URL.createObjectURL(file);

    picture.onload = function () {
        const canvas = document.createElement('canvas');
        canvas.width = 1600;
        canvas.height = picture.height * (1600 / picture.width);
        canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        removeSelection(pageWallpaperOptions);
        setPageWallpaper(`url(${dataUrl})`);
    };
});