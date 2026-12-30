document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('interest-form').addEventListener('submit', function(event) {
  event.preventDefault();
  document.getElementById('form-note').textContent = 'Thanks for your interest. This is a demo form and has not sent or saved your information. Connect Supabase before launch.';
});
const languageCopy = {
  en: ['Every possibility','begins with a step.','Project Udaan is building pathways to opportunity through community, learning, and action.','Discover our mission'],
  es: ['Cada posibilidad','comienza con un paso.','Project Udaan crea caminos hacia nuevas oportunidades mediante la comunidad, el aprendizaje y la acción.','Descubre nuestra misión'],
  hi: ['हर संभावना','एक कदम से शुरू होती है।','Project Udaan समुदाय, सीखने और प्रयास के माध्यम से अवसरों के रास्ते बना रहा है।','हमारा उद्देश्य जानें'],
  fr: ['Chaque possibilité','commence par un pas.','Project Udaan ouvre des voies vers les opportunités grâce à la communauté, à l’apprentissage et à l’action.','Découvrir notre mission'],
  pt: ['Toda possibilidade','começa com um passo.','Project Udaan cria caminhos para oportunidades por meio da comunidade, da aprendizagem e da ação.','Conheça nossa missão'],
  zh: ['每一种可能','都始于一步。','Project Udaan 通过社区、学习与行动开辟机会之路。','了解我们的使命'],
  ar: ['كل إمكانية','تبدأ بخطوة.','يفتح مشروع Udaan طرقًا نحو الفرص من خلال المجتمع والتعلم والعمل.','اكتشف رسالتنا'],
  ko: ['모든 가능성은','한 걸음에서 시작됩니다.','Project Udaan은 공동체, 배움, 실천을 통해 기회의 길을 만듭니다.','우리의 사명 알아보기'],
  vi: ['Mọi khả năng','đều bắt đầu bằng một bước.','Project Udaan mở ra con đường đến cơ hội thông qua cộng đồng, học tập và hành động.','Khám phá sứ mệnh']
};
document.getElementById('language').addEventListener('change', function() {
  const t = languageCopy[this.value] || languageCopy.en;
  document.querySelector('h1').innerHTML = t[0] + '<br><em>' + t[1] + '</em>';
  document.querySelector('.lead').textContent = t[2];
  document.querySelector('.hero .button').textContent = t[3];
  document.documentElement.lang = this.value;
});