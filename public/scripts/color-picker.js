// ================================ //
// FUNCTION TO SET CSS VARIABLE
// ================================ //
function setColor(variable, value) {
  document.documentElement.style.setProperty(variable, value);
}

// ================================ //
// CREATE PICKR INSTANCES
// ================================ //
const primaryPicker = Pickr.create({
  el: '#color-picker-primary',
  theme: 'classic',
  default: '#37314E',
  swatches: ['#F44336','#E91E63','#9C27B0','#673AB7','#3F51B5','#2196F3','#03A9F4','#00BCD4','#009688'],
  components: {
    preview: true,
    opacity: true,
    hue: true,
    interaction: { hex:true, rgba:true, hsla:true, input:true, clear:true, save:true }
  }
});

const secondaryPicker = Pickr.create({
  el: '#color-picker-secondary',
  theme: 'classic',
  default: '#4F4870',
  swatches: ['#F44336','#E91E63','#9C27B0','#673AB7','#3F51B5','#2196F3','#03A9F4','#00BCD4','#009688'],
  components: {
    preview: true,
    opacity: true,
    hue: true,
    interaction: { hex:true, rgba:true, hsla:true, input:true, clear:true, save:true }
  }
});

const textPicker = Pickr.create({
  el: '#color-picker-text',
  theme: 'classic',
  default: '#FFF7DE',
  swatches: ['#F44336','#E91E63','#9C27B0','#673AB7','#3F51B5','#2196F3','#03A9F4','#00BCD4','#009688'],
  components: {
    preview: true,
    opacity: true,
    hue: true,
    interaction: { hex:true, rgba:true, hsla:true, input:true, clear:true, save:true }
  }
});

// ================================ //
// FUNCTION TO BIND LIVE PREVIEW + SAVE-ONLY BEHAVIOR
// ================================ //
function bindPickerWithPreview(pickr, cssVar, storageKey) {

  // Wait until pickr is fully initialized
  pickr.on('init', () => {
    const saved = localStorage.getItem(storageKey) || pickr.getColor().toHEXA().toString();
    setColor(cssVar, saved);
    pickr.setColor(saved);

    // Add white border to swatches for visibility
    pickr.root.querySelectorAll('.pcr-button').forEach(btn => {
      btn.style.border = '2px solid white';
      btn.style.boxSizing = 'border-box';
    });
  });

  let originalColor;

  // Remember current color when picker opens
  pickr.on('show', () => {
    originalColor = getComputedStyle(document.documentElement)
      .getPropertyValue(cssVar)
      .trim();
  });

  // Live preview while dragging
  pickr.on('change', color => {
    if (!color) return;
    setColor(cssVar, color.toHEXA().toString());
  });

  // Save commits permanent color
  pickr.on('save', color => {
    if (!color) return;
    const newColor = color.toHEXA().toString();
    localStorage.setItem(storageKey, newColor);
    setColor(cssVar, newColor);
    pickr.setColor(newColor); // sync picker's internal color
    originalColor = newColor;
  });

  // Hide without saving → revert
  pickr.on('hide', () => {
    const currentSaved = localStorage.getItem(storageKey) || originalColor;
    setColor(cssVar, currentSaved);
    pickr.setColor(currentSaved); // reset picker's internal color
  });
}

// ================================ //
// BIND ALL PICKERS
// ================================ //
bindPickerWithPreview(primaryPicker, '--primary-color', 'primaryColor');
bindPickerWithPreview(secondaryPicker, '--secondary-color', 'secondaryColor');
bindPickerWithPreview(textPicker, '--text-color', 'textColor');

// ================================ //
// LOAD SAVED COLORS ON PAGE LOAD
// ================================ //
window.addEventListener('DOMContentLoaded', () => {
  const savedPrimary = localStorage.getItem('primaryColor') || '#212121';
  const savedSecondary = localStorage.getItem('secondaryColor') || '#1B1B1B';
  const savedText = localStorage.getItem('textColor') || '#FFFFFF';

  setColor('--primary-color', savedPrimary);
  setColor('--secondary-color', savedSecondary);
  setColor('--text-color', savedText);

  primaryPicker.setColor(savedPrimary);
  secondaryPicker.setColor(savedSecondary);
  textPicker.setColor(savedText);
});










/**** SLIDER (for monochrome UI)*******************************************************/
const slider = document.getElementById('grayRange');
const preview = document.getElementById('grayPreview');
const icons = document.querySelectorAll('.ui');
const searchBarText = document.getElementById('site-search');
const gptButton = document.querySelectorAll('.model-btn');
// const saveButton = document.getElementByClass('infinity-button');

function updateGrayUI(value) {
  const brightness = value / 100;
  const gray = Math.round(brightness * 255);
  const color = `rgb(${gray}, ${gray}, ${gray})`;

  // Update preview background
  preview.style.background = color;

  // Update all .ui icons
  icons.forEach(icon => {
    icon.style.filter = `brightness(${brightness})`;
    icon.style.opacity = '0.85';
  });

  // Update GPT button text and caret
  gptButton.forEach(btn => {
    btn.style.color = color;
    btn.style.setProperty('--btn-text-color', color);
  });

  // Update search bar placeholder
  if (searchBarText) {
    searchBarText.style.setProperty('--placeholder-color', color);
  }
}

// Event listener
slider.addEventListener('input', e => {
  const value = e.target.value;
  updateGrayUI(value);
  localStorage.setItem('grayValue', value);
});

// Initialize
const savedGray = localStorage.getItem('grayValue');
if (savedGray !== null) {
  slider.value = savedGray;
  updateGrayUI(savedGray);
} else {
  updateGrayUI(slider.value);
}