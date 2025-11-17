
// const supabaseUrl ='https://zqmzvqtuuxwqwlyjaiyk.supabase.co'
// const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpxbXp2cXR1dXh3cXdseWphaXlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4NTc1NTgsImV4cCI6MjA3ODQzMzU1OH0._YNbTcoForVSsHp7Ib0cY-Yx8wHSX5gkdqmb0I816-o"


const client = supabase.createClient('https://zqmzvqtuuxwqwlyjaiyk.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpxbXp2cXR1dXh3cXdseWphaXlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI4NTc1NTgsImV4cCI6MjA3ODQzMzU1OH0._YNbTcoForVSsHp7Ib0cY-Yx8wHSX5gkdqmb0I816-o')
// const client = supabase.createClient(supabaseUrl, supabaseKey)

console.log(supabase);



let user = document.getElementById('name')
let number = document.getElementById('num')
let email = document.getElementById('email')
let password = document.getElementById('pass')
let signUp = document.getElementById('btn-Signup')
let login = document.getElementById('btn-login')


if(signUp){

    signUp.addEventListener('click', async()=>{
        
        const { data, error } = await client.auth.signUp(
            {
                email: email.value,
                password: password.value,
                options: {
                    emailRedirectTo: 'http://127.0.0.1:5500/index.html',
                    
                    data:{
                        displayName : user.value,
                        number : number.value
                    }
                }
            }
        )
        
        
        if(error){
            console.log("error"+ error);
            
        }else{
            console.log('data', data);
            
        }
        
    })
    
}
    


login.addEventListener('click', async()=>{

const { data, error } = await client.auth.signInWithPassword({
  email: email.value,
  password: password.value,
})

if(error){
    console.log("error"+ error.message);
    
}else{
    console.log("data", data);
    window.location.href = `https://rizwanbhatti.github.io/dashboard.html`
    
}

})