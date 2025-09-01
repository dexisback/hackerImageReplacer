//find all the src of all the images in the webpage, 
//replace that part with image of your choice ka url,
//voila
console.log("Extension working");

//get the array of all the images:
const imageArray=document.querySelectorAll("img");
const myImage= chrome.runtime.getURL("myImage.jpeg");
//every image is an object, containing so much of things
//reach the src in every
imageArray.forEach(item=>{
    item.src=myImage;
})

