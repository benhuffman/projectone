const chatBox = document.getElementById('chat2');

const windowSlider = document.getElementById('window-width');
const pillContainer = document.getElementById('pillContainer');
const textContainer2 = document.getElementById('kill');

function expandChat(value) {
  chatBox.style.maxWidth = value + 'px';
  
  pillContainer.style.width = value + 'px';
  textContainer2.style.width = (value-150) + 'px';
 
}

// Highlight while dragging
windowSlider.addEventListener('input', e => {
  expandChat(e.target.value);
  chatBox.classList.add('active');
});

// Remove highlight when done
windowSlider.addEventListener('mouseup', () => {
  chatBox.classList.remove('active');
});
windowSlider.addEventListener('touchend', () => {
  chatBox.classList.remove('active');
});