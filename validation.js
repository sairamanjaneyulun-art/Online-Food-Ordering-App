function validate() {
    
    let email = document.getElementById("emailId").value.trim();
    let password = document.getElementById("password").value.trim(); 
    
    let users = [
        {email:"raj@gmail.com",password:"raj@123"},
        {email:"ravi@gmail.com",password:"ravi@123"},
        {email:"ramesh@gmail.com",password:"ramesh@123"},
        {email: "admin@gmail.com", password: "admin@123"}
    ];
    
    let validUser = users.find(
        user => user.email === email && user.password === password
    );
    
    if (validUser) {
        sessionStorage.setItem("user", email);
        alert("Login Successful")
        window.location.href = "dashboard.html"
        return false;
    }
    else{
        alert("Invalid email or password");
        return false;
    }
    
}