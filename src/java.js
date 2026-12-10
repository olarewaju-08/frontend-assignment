function welcomeMessage() {
    alert(`welcome to my potfolio! Thanks for visiting my website.`);
}
welcomeMessage();
document.addEventListener("DOMContentLoaded", function()
{
const experienceLink =
document.querySelector(`a[href="#experience"]`);

experienceLink.addEventListener("click", function()
{
    alert("my journey so far");
});
})
document.addEventListener("DOMContentLoaded", function() {
const skillsLink =
document.querySelector(`a[href="#skills"]`)
skillsLink.addEventListener("click", function() {
    alert("my skills");
})
})