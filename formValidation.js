class formValidation {
   static formSubmit() {
       let form = document.getElementById("form");
       form.addEventListener("submit", function(value){
        value.preventDefault();

        let name = document.getElementById("name").value;
        let email = document.getElementById("email").value;
        let password = document.getElementById("password").value;
        let country = document.getElementById("country").value;
        let gender = document.getElementsByName("gender").value;



       }) 
    }
   static namevalidation() {
        
    }
   static emailvalidation() {
        
    }
}