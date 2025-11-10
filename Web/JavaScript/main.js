document.querySelector('p').addEventListener('click', function() {
    // Create a popup container
    const popup = document.createElement('div');
    popup.style.position = 'fixed';
    popup.style.top = '50%';
    popup.style.left = '50%';
    popup.style.transform = 'translate(-50%, -50%)';
    popup.style.backgroundColor = 'grey'
    popup.style.padding = '20px';
    popup.style.borderRadius = '10px';
    popup.style.boxShadow = '0 0 10px rgba(0,0,0,0.3)';
    popup.style.zIndex = '1000';

  
    // Add image
    const img = document.createElement('img');
    img.src = 'pingu.png';
    img.alt = 'Random Image';
    img.style.maxWidth = '200px';
    img.style.display = 'block';
    img.style.margin = '10px auto';
    popup.appendChild(img);

    // Add close button
    const closeButton = document.createElement('button');
    closeButton.textContent = 'Close';
    closeButton.style.display = 'block';
    closeButton.style.margin = '10px auto';
    closeButton.onclick = function() {
        document.body.removeChild(popup);
    };
    popup.appendChild(closeButton);

    // Add popup to body
    document.body.appendChild(popup);
});


// Wire the "Try Me" button to the showAlert function (if present)
const tryBtn = document.getElementById('tryme');
if (tryBtn) {
    tryBtn.addEventListener('click', showAlert);
     alert('Button clicked!');
}