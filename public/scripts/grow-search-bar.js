const textarea = document.getElementById('prompt');
const pillContainer2 = document.getElementById('pillContainer');
const physicalPill = document.getElementById('searchPill');
// const textContainer = document.getElementById('kill');

const submitButton = document.getElementById('send');
submitButton.disabled = true;

// Store the base height of the textarea
const originalHeight = textarea.scrollHeight;

// The difference you want between the pill and the text area
const paddingOffset = 37;

var firstIteration = true;

textarea.addEventListener('input', function () {
  // Reset textarea height to fit content
  this.style.height = 'auto';
  this.style.height = this.scrollHeight + 'px';
  

  
  const totalHeight = this.scrollHeight + paddingOffset;
  pillContainer2.style.height = totalHeight + 'px';
  // textContainer.style.height = totalHeight + 'px';

  
  if (this.scrollHeight > originalHeight) {

    physicalPill.style.borderRadius = '20px';

    // if (firstIteration){
    //   let currentBottom = parseInt(window.getComputedStyle(textContainer).bottom) || 0;
    //   textContainer.style.bottom = (currentBottom + 30) + "px";

    //   let currentHeight = parseInt(window.getComputedStyle(pillContainer2).height) || 0;
    //   pillContainer2.style.height = (currentHeight + 30) + "px";

    //   firstIteration = false
    // }
    
  }
 

  if (this.value.length === 0) {
    submitButton.style.opacity = 0.2;
    submitButton.disabled = true;
    submitButton.style.cursor = "default";
    physicalPill.style.borderRadius = '9999px';

  } else {
    submitButton.style.opacity = 0.8;
    submitButton.disabled = false;
    submitButton.style.cursor = "pointer";


  }
});


const bubbleBot = document.getElementById('ai-bubble');
const chatWindow = document.getElementById('messages');

const arr = [];
submitButton.addEventListener('click', function () {
  console.log("moving to bottom.");
    pillContainer2.style.bottom = 30 + 'px';
    chatWindow.style.opacity = 1;
    chatWindow.style.pointerEvents = "auto";

    



});

