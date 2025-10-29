const selectTags = document.querySelectorAll(`select`);
const fromText = document.getElementById(`fromText`);
const toText = document.getElementById(`toText`);
const exchangeBtn = document.getElementById(`exchangeBtn`);
const icons = document.querySelectorAll(`.icons i`)

selectTags.forEach(selectTag => {
    for (const lang in detailedLangs) {
        const optionTag = document.createElement(`option`);
        optionTag.textContent = detailedLangs[lang];
        optionTag.value = lang
        selectTag.appendChild(optionTag)
    }
})

window.addEventListener(`load`, () => {
    fromText.value = "";
    toText.value = "";
    fromText.focus();
})


selectTags[0][0].value = "en-GB";
selectTags[0][0].textContent = "English (English)";
selectTags[0][1].value = "ar-SA";
selectTags[0][1].textContent = "Arabic (العربية)";
selectTags[1][0].value = "ar-SA";
selectTags[1][0].textContent = "Arabic (العربية)";
selectTags[1][1].value = "en-GB";
selectTags[1][1].textContent = "English (English)";


const translateFunc = () => {
    let text = fromText.value;
    let translateFrom = selectTags[0].value;
    let translateTo = selectTags[1].value;
    if(!text) return;
    let API_URL = `https://api.mymemory.translated.net/get?q=${text}&langpair=${translateFrom}|${translateTo}`;
    fetch(API_URL)
    .then(result => result.json())
    .then(data => {
        if(fromText.value.trim().split(` `).length < 2) {
        let wordsArr = [];
        data.matches.forEach(word => {
            wordsArr.push(word.translation)
        })
        toText.value = fromText.value != "" ? wordsArr.join(`\n \n`) : "";
        }else{
            toText.value = fromText.value != "" ? data.matches[0].translation : "";
        }
    }).catch(toText.value = `Loading...`)
    if(fromText.value != "") {
    icons[0].style.color = `#f3f4f6`
    icons[0].style.cursor = `pointer`
    icons[1].style.color = `#f3f4f6`
    icons[1].style.cursor = `pointer`
    icons[2].style.color = `#f3f4f6`
    icons[2].style.cursor = `pointer`
    icons[3].style.color = `#f3f4f6`
    icons[3].style.cursor = `pointer`
    }
}

const exchangeFunc = () =>{
    let temporaryFrom = selectTags[0].value;
    selectTags[0].value = selectTags[1].value;
    selectTags[1].value = temporaryFrom;
    let temporaryText = fromText.value;
    fromText.value = toText.value;
    toText.value = temporaryText;
}

const copyFromText = () => {
    navigator.clipboard.writeText(fromText.value)
}
const copyToText = () => {
    navigator.clipboard.writeText(toText.value)
}

const fromTextSound = () => {
    let fromSound = new SpeechSynthesisUtterance(fromText.value)
    fromSound.lang = selectTags[0].value
    speechSynthesis.speak(fromSound)
}
const toTextSound = () => {
    let toSound = new SpeechSynthesisUtterance(toText.value)
    toSound.lang = selectTags[1].value
    speechSynthesis.speak(toSound)
}

fromText.addEventListener(`input`, translateFunc);
fromText.addEventListener(`input`, () => {
    if(!fromText.value) {
    icons[0].style.color = `#9f9f9fc5`
    icons[0].style.cursor = `default`
    icons[1].style.color = `#9f9f9fc5`
    icons[1].style.cursor = `default`
    icons[2].style.color = `#9f9f9fc5`
    icons[2].style.cursor = `default`
    icons[3].style.color = `#9f9f9fc5`
    icons[3].style.cursor = `default`
    }
});
selectTags[0].addEventListener(`change`, translateFunc);
selectTags[1].addEventListener(`change`, translateFunc);
exchangeBtn.addEventListener(`click`, exchangeFunc);
icons[1].addEventListener(`click`, copyFromText)
icons[3].addEventListener(`click`, copyToText)
icons[0].addEventListener(`click`, fromTextSound)
icons[2].addEventListener(`click`, toTextSound)

