const projecTitle = " про пабгчик";
const title = " информация про игрушку пабгчик";
const authorName = " Senju ";
let section = " 8";
const isAdaptive = true;
console.log(projecTitle);
console.log(title);
console.log(authorName);
console.log(section);
console.log(isAdaptive);

function ShowStartMessege() {
  console.log("джава началась...");
}
ShowStartMessege();

function getNextSectionsCount1(count, count1) {
  return count + count1;
}
console.log(getNextSectionsCount1(6, 6));

function getNextSectionsCount2(count, count2) {
  return count - count2;
}
console.log(getNextSectionsCount2(6, 6));

function getNextSectionsCount3(count, count3) {
  return count * count3;
}
console.log(getNextSectionsCount3(6, 6));

function getNextSectionsCount4(count, count4) {
  return count / count4;
}
console.log(getNextSectionsCount4(6, 6));

const about_button = document.querySelector("#about_button");
const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");

console.log(about_button);
console.log(button1);
console.log(button2);

function SAD0() {
  about_button.textContent = "eexexex";
}
button1.addEventListener("click", SAD0);

function SAD1() {
  about_button.textContent = "my xaaxaxx";
}
button2.addEventListener("click", SAD1);

const feedbackForm = document.querySelector("#feedback_form");
const ratingInput = document.querySelector("#rating_input");
const resultRating = document.querySelector("#result_rating");

function handleFeedbackSumbit(event) {
  event.preventDefault();

  const rating = Number(ratingInput.value);
  console.log(rating);
  if (rating >= 7) {
    resultRating.src = "img/gooooooooooooooood.jfif";
  } else if (rating >= 4) {
    resultRating.src = "img/normal.jfif";
  } else {
    resultRating.src = "img/bad.jfif";
  }
}

feedbackForm.addEventListener("submit", handleFeedbackSumbit);

const galleryImages = [
  '56789.jpg',
  'metro.jpg',
  'sea event.webp',];

const galleryMainImages = document.querySelector('#gallery_main_image');
const galleryCurrentImagesName = document.querySelector('#gallery_main_image_name');
const nextGalleryImageButton = document.querySelector("#next_gallery_imagee_button");
const backGalleryImageButton = document.querySelector("#back_gallery_imagee_button");
let CurrentGalleryIndex = 0 ;

function showCurrentGalleryImage() {
  galleryMainImages.src = "img/" + galleryImages[CurrentGalleryIndex];
  galleryCurrentImagesName.innerHTML =
    "Текущее изображение: <strong>" +
    galleryImages[CurrentGalleryIndex] +
    "</strong>";
}

function showNextGalleryImage() {
  CurrentGalleryIndex++;
  if (CurrentGalleryIndex >= galleryImages.length) {
    CurrentGalleryIndex = 0;
  }
  showCurrentGalleryImage();
}
showCurrentGalleryImage();
nextGalleryImageButton.addEventListener("click", showNextGalleryImage);

function showBackGalleryImage() {
  CurrentGalleryIndex--;
  if (CurrentGalleryIndex < 0) {
    CurrentGalleryIndex = galleryImages.length - 1;
  }
  showCurrentGalleryImage();
}
backGalleryImageButton.addEventListener("click", showBackGalleryImage);

const masFacts = [
  ' игра не для слабонервных',
  ' тдм тоже ',
  ' метро там же', ];

const factsList = document.querySelector('#fact_list');
function renderFactsList(){
  factsList.innerHTML = '';
  for(let index = 0; index < masFacts.length; index++){
    const factItem = document.createElement('li');
    factItem.textContent = index + '-' + masFacts[index];
    factsList.append(factItem);
  }
}
renderFactsList();

const newFactInput = document.querySelector('#new_fact_input');
const addFactButton = document.querySelector('#add_fact_button');
const factStatus = document.querySelector('#fact_status');

function addFact() {
  const newFact = newFactInput.value.trim();
  if (newFact == '') {
    factStatus.textContent = ' введите факт ';
    return;
  }
  if (masFacts.indexOf(newFact) >= 0) {
    factStatus.textContent = ' уже был'
    return; }
  masFacts.push(newFact);
  renderFactsList();
  newFactInput.value = '';
  factStatus.textContent = 'факт добавлен '
}
addFactButton.addEventListener('click', addFact)