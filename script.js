//  I have Initialize the LightGallery plugin
// This setup enable smooth transitions, autoplay, zoom, and fullscreen views.

const galleryElement = document.getElementById("lightgallery");

lightGallery(galleryElement, {
  // Its is Enable useful plugins for enhanced interactivity
  plugins: [lgZoom, lgFullscreen, lgAutoplay],

  //  Animation speed for slide transition is:
  speed: 600,

  //Disable the download button for  cleaner UI
  download: false,

  // It Enable autoplay with a 4-second interval
  autoplay: true,
  pause: 4000,

  // 🎞️ Transition effect between images
  mode: "lg-slide",

  // ⏳ Display progress bar during autoplay
  progressBar: true,
});
