const quote = document.getElementById('quote')
const btn = document.getElementById('generate-button')

const quotes = ["A computer science education cannot make anyone an expert programmer, any more than learning brushes and pigments can make anyone an expert painter.",
			"Always code as if the person who ends up maintaining your code will be a violent psychopath who knows where you live.",
			"There are only two hard things in Computer Science: cache invalidation and naming things.",
			"C makes it easy to shoot yourself in the foot; C++ makes it harder, but when you do, it blows your whole leg off.",
			"The proper use of comments is to compensate for our failure to express ourselves in code."]

btn.addEventListener('click', function(){
	const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
	quote.textContent = randomQuote;
});