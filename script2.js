
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); 

    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    
    if (name && email && message) {
        document.getElementById('response-message').textContent = "Merci pour votre message, nous vous répondrons bientôt.";
        document.getElementById('response-message').style.color = 'green';
        
        
        document.getElementById('contact-form').reset();
    } 
    else {
        document.getElementById('response-message').textContent = "Tous les champs sont obligatoires.";
        document.getElementById('response-message').style.color = 'red';
    }
});








document.getElementById('inscription-form').addEventListener('submit', function(event) {
    event.preventDefault(); 

   
    const username = document.getElementById('username').value;
    const email = document.getElementById('inscription-email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    
    if (username && email && password && confirmPassword) {
        
        if (password === confirmPassword) {
            document.getElementById('inscription-response-message').textContent = "Inscription réussie !";
            document.getElementById('inscription-response-message').style.color = 'green';

            
            document.getElementById('inscription-form').reset();
        } else {
            document.getElementById('inscription-response-message').textContent = "Les mots de passe ne correspondent pas.";
            document.getElementById('inscription-response-message').style.color = 'red';
        }
    } else {
        document.getElementById('inscription-response-message').textContent = "Tous les champs sont obligatoires.";
        document.getElementById('inscription-response-message')}
    })

