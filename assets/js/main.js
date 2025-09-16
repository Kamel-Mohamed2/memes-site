const memeNumbering = document.querySelector(".memeNumbering");
const showMemeBtn = document.querySelector(".showMemeBtn");
const userInput = document.querySelector(".userInput");
const meme = document.querySelector(".meme");

let dataRequest = fetch("https://api.imgflip.com/get_memes");
dataRequest
  .then((response) => response.json())
  .then((memes) => {
    // get memes and memes length
    let memeData = memes.data.memes;
    memeNumbering.innerHTML = `
    Enter Number From 0 To ${memeData.length - 1}
    `;
    return memeData; // return the memes
  })
  .then((memeData) => {
    // add event listner to show the selected meme
    showMemeBtn.addEventListener("click", () => {
      let memeNumber = userInput.value.trim();
      if (
        isNaN(memeNumber) || // user enters text
        memeNumber < 0 || // user enters number out of range
        memeNumber > memeData.length - 1
      ) {
        meme.innerHTML =
          "<h1 class = 'text-danger'>Please Enter A Valid Number</h1>";
      } else {
        let selectedMeme = memeData[memeNumber];
        meme.innerHTML = `
            <h1 class="text-warning">${selectedMeme.name}</h1>
            <div class="memeImg"><img src="${selectedMeme.url}" alt="" class="w-100 rounded-4"></div>`;
      }
    });
  })
  .catch(() => {
    memeNumbering.innerHTML = `There Was A Problem , Please Try Again Later`;
  });
