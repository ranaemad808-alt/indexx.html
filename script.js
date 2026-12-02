
var welcomeBtn = document.getElementById('welcomeBtn');
var welcomeMsg = document.getElementById('welcomeMsg');

var clicked = false;

welcomeBtn.onclick = function() {
    if (clicked == false) {
        welcomeMsg.innerHTML = '🎉 أهلاً وسهلاً بك في تقرير روبوتات الدردشة! نتمنى لك قراءة ممتعة ومفيدة 🤖';
        clicked = true;
        welcomeBtn.innerHTML = '✅ تم الترحيب';
    } else {
        welcomeMsg.innerHTML = '';
        clicked = false;
        welcomeBtn.innerHTML = '👋 اضغط هنا للترحيب';
    }
};


var colorBtn = document.getElementById('colorBtn');
var colors = ['#f0f4f8', '#fef9e7', '#f5eef8', '#eafaf1', '#fdedec', '#ebf5fb'];
var colorIndex = 0;

colorBtn.onclick = function() {
    colorIndex = (colorIndex + 1) % colors.length;
    document.body.style.backgroundColor = colors[colorIndex];
};


var links = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < links.length; i++) {
    links[i].onclick = function(e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };
}