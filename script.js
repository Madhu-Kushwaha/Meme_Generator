const generateButton = document.querySelector('.generate-button')
const memeTitle = document.querySelector('.meme-title')
const memeImage = document.querySelector('.meme-image')
const authorOutput = document.querySelector('.author')

function getMeme() {
  fetch('https://meme-api.com/gimme/wholesomememes')
  .then((res) => res.json())
  .then((data) => {
    const {author,title, url} = data
    // console.log(data)
    memeTitle.innerText = title
    memeImage.src = url 
    authorOutput.innerText = author

  })
}
generateButton.addEventListener('click' , () => {
   getMeme()
})